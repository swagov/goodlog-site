import { serverEnv } from "../config/env.js";
import { incrementVercelKvWindow, isVercelKvConfigured } from "../integrations/vercelKvRateLimitStore.js";

const buckets = globalThis.__goodlogRateLimitBuckets || new Map();

globalThis.__goodlogRateLimitBuckets = buckets;

let hasWarnedAboutFallback = false;
let hasWarnedAboutKvStoreError = false;

const readClientIdentifier = (request) => {
  const forwardedFor = request?.headers?.["x-forwarded-for"]
    || request?.headers?.get?.("x-forwarded-for");
  const realIp = request?.headers?.["x-real-ip"] || request?.headers?.get?.("x-real-ip");
  const socketIp = request?.socket?.remoteAddress;

  if (Array.isArray(forwardedFor)) {
    return forwardedFor[0] || "unknown";
  }

  if (typeof forwardedFor === "string" && forwardedFor.trim()) {
    return forwardedFor.split(",")[0].trim();
  }

  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim();
  }

  return socketIp || "unknown";
};

export const createRateLimit = ({
  windowMs = 15 * 60 * 1000,
  maxRequests = 10,
  keyPrefix = "default",
} = {}) => {
  const incrementInMemoryWindow = (key) => {
    const now = Date.now();
    const bucket = buckets.get(key);

    if (!bucket || now > bucket.resetAt) {
      const nextState = {
        count: 1,
        resetAt: now + windowMs,
      };
      buckets.set(key, nextState);
      return {
        count: nextState.count,
        resetAfterMs: windowMs,
        storage: "memory_fallback",
      };
    }

    bucket.count += 1;

    return {
      count: bucket.count,
      resetAfterMs: Math.max(0, bucket.resetAt - now),
      storage: "memory_fallback",
    };
  };

  const check = async (requestOrKey) => {
    const clientIp =
      typeof requestOrKey === "string" ? requestOrKey : readClientIdentifier(requestOrKey);
    const rateLimitKey = [
      serverEnv.kvRateLimitPrefix,
      serverEnv.deploymentEnvironment,
      keyPrefix,
      clientIp,
    ].join(":");

    let state;

    if (isVercelKvConfigured()) {
      try {
        state = await incrementVercelKvWindow({
          key: rateLimitKey,
          windowMs,
        });
      } catch (error) {
        if (!hasWarnedAboutKvStoreError) {
          hasWarnedAboutKvStoreError = true;
          console.error(
            JSON.stringify({
              timestamp: new Date().toISOString(),
              level: "error",
              event: "rate_limit.kv_store_unavailable",
              message: error.message,
              code: error.code || "KV_RATE_LIMIT_UNKNOWN_ERROR",
            }),
          );
        }

        state = {
          ...incrementInMemoryWindow(rateLimitKey),
          fallbackReason: "kv_request_failed",
          degradedFrom: "vercel_kv",
          storeErrorCode: error.code || "KV_RATE_LIMIT_UNKNOWN_ERROR",
        };
      }
    } else {
      if (!hasWarnedAboutFallback) {
        hasWarnedAboutFallback = true;
        console.warn(
          JSON.stringify({
            timestamp: new Date().toISOString(),
            level: "warn",
            event: "rate_limit.memory_fallback_enabled",
            message: "KV_REST_API_URL/KV_REST_API_TOKEN are not configured; using in-memory fallback.",
          }),
        );
      }

      state = {
        ...incrementInMemoryWindow(rateLimitKey),
        fallbackReason: "kv_not_configured",
      };
    }

    const remaining = Math.max(0, maxRequests - state.count);
    const metadata = {
      identifier: clientIp,
      count: state.count,
      limit: maxRequests,
      remaining,
      resetAfterMs: state.resetAfterMs,
      storage: state.storage,
      fallbackReason: state.fallbackReason,
      degradedFrom: state.degradedFrom,
      storeErrorCode: state.storeErrorCode,
    };

    if (state.count > maxRequests) {
      const error = new Error("Too many requests. Please wait a few minutes and try again.");
      error.statusCode = 429;
      error.rateLimit = metadata;
      throw error;
    }

    return metadata;
  };

  return {
    check,
    readClientIdentifier,
  };
};

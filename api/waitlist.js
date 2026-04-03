import crypto from "node:crypto";
import { serverEnv } from "../server/config/env.js";
import { captureServerException, initializeServerMonitoring } from "../server/monitoring/sentry.server.js";
import { createRequestLogger } from "../server/observability/requestLogger.js";
import { createWaitlistLead } from "../server/services/waitlistService.js";
import { createRateLimit } from "../server/utils/rateLimit.js";

const waitlistRateLimit = createRateLimit({
  windowMs: 10 * 60 * 1000,
  maxRequests: 8,
  keyPrefix: "waitlist",
});

const createDefaultRateLimitMetadata = () => ({
  limit: 8,
  remaining: 8,
  resetAfterMs: 0,
  storage: "uninitialized",
});

const setRateLimitHeaders = (res, rateLimit, { includeRetryAfter = false } = {}) => {
  if (!rateLimit) {
    return;
  }

  res.setHeader("x-rate-limit-limit", String(rateLimit.limit));
  res.setHeader("x-rate-limit-remaining", String(rateLimit.remaining));
  res.setHeader("x-rate-limit-reset-after-ms", String(rateLimit.resetAfterMs));
  res.setHeader("x-rate-limit-storage", rateLimit.storage);

  if (includeRetryAfter && rateLimit.resetAfterMs > 0) {
    res.setHeader("retry-after", String(Math.ceil(rateLimit.resetAfterMs / 1000)));
  }
};

const readJsonBody = async (req) => {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }

  if (typeof req.body === "string" && req.body.trim()) {
    try {
      return JSON.parse(req.body);
    } catch {
      const error = new Error("Invalid JSON body.");
      error.statusCode = 400;
      throw error;
    }
  }

  const chunks = [];

  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  if (chunks.length === 0) {
    return {};
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Invalid JSON body.");
    error.statusCode = 400;
    throw error;
  }
};

export default async function handler(req, res) {
  initializeServerMonitoring();

  const clientId = waitlistRateLimit.readClientIdentifier(req);
  const requestId =
    req.headers["x-request-id"]
    || req.headers["x-vercel-id"]
    || crypto.randomUUID();
  res.setHeader("x-request-id", requestId);
  res.setHeader("cache-control", "no-store");
  setRateLimitHeaders(res, createDefaultRateLimitMetadata());
  const logger = createRequestLogger({
    requestId,
    route: "/api/waitlist",
    method: req.method,
    clientId,
  });

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    logger.complete(405, { outcome: "method_not_allowed" });
    return res.status(405).json({
      error: "Method not allowed.",
    });
  }

  try {
    const body = await readJsonBody(req);
    const rateLimit = await waitlistRateLimit.check(req);
    setRateLimitHeaders(res, rateLimit);

    if (rateLimit.degradedFrom || rateLimit.storeErrorCode) {
      logger.info("rate_limit.degraded", {
        rateLimitStorage: rateLimit.storage,
        fallbackReason: rateLimit.fallbackReason,
        degradedFrom: rateLimit.degradedFrom,
        storeErrorCode: rateLimit.storeErrorCode,
      });
    }

    const lead = await createWaitlistLead({
      email: body?.email || "",
      source: body?.source || "marketing_waitlist_section",
      locale: body?.locale || req.headers["accept-language"] || "en",
      userAgent: req.headers["user-agent"] || "unknown",
    });

    logger.complete(200, {
      outcome: "accepted",
      emailHash: logger.redact(lead.email),
      source: body?.source || "marketing_waitlist_section",
      rateLimitRemaining: rateLimit.remaining,
      rateLimitStorage: rateLimit.storage,
    });

    return res.status(200).json({
      ok: true,
      lead,
    });
  } catch (error) {
    if (error?.rateLimit) {
      setRateLimitHeaders(res, error.rateLimit, {
        includeRetryAfter: error?.statusCode === 429,
      });
    }

    logger.error("waitlist.submit_failed", error, {
      rateLimitStorage: error?.rateLimit?.storage,
      rateLimitCount: error?.rateLimit?.count,
      rateLimitRemaining: error?.rateLimit?.remaining,
      rateLimitResetAfterMs: error?.rateLimit?.resetAfterMs,
    });

    const statusCode =
      typeof error?.statusCode === "number" && error.statusCode >= 400 && error.statusCode < 500
        ? error.statusCode
        : 500;

    const shouldIgnoreForSentry =
      statusCode === 429 && serverEnv.ignoreRateLimitErrors;

    if (!shouldIgnoreForSentry) {
      await captureServerException(error, {
        route: "/api/waitlist",
        requestId,
        method: req.method,
        hasBody: Boolean(req.body),
        rateLimitStorage: error?.rateLimit?.storage,
        rateLimitResetAfterMs: error?.rateLimit?.resetAfterMs,
      });
    } else {
      logger.info("waitlist.rate_limit_not_captured", {
        rateLimitStorage: error?.rateLimit?.storage,
        ignoreRateLimitErrors: true,
      });
    }

    logger.complete(statusCode, {
      outcome: statusCode === 429 ? "rate_limited" : "error",
      rateLimitStorage: error?.rateLimit?.storage,
      rateLimitRemaining: error?.rateLimit?.remaining,
    });

    return res.status(statusCode).json({
      error: statusCode < 500 ? error.message : "Unexpected server error.",
    });
  }
}

import crypto from "node:crypto";
import { serverEnv } from "../server/config/env.js";
import { captureServerException, initializeServerMonitoring } from "../server/monitoring/sentry.server.js";
import { createRequestLogger } from "../server/observability/requestLogger.js";
import { applyCorsHeaders, assertAllowedOrigin } from "../server/security/origin.js";
import { createWaitlistLead } from "../server/services/waitlistService.js";
import { createRateLimit } from "../server/utils/rateLimit.js";
import {
  parseWaitlistPayload,
  WAITLIST_HONEYPOT_FIELD,
} from "../server/validation/waitlistSchema.js";

const waitlistRateLimit = createRateLimit({
  windowMs: 60 * 1000,
  maxRequests: 5,
  keyPrefix: "waitlist",
});

const MAX_REQUEST_BODY_BYTES = 2 * 1024;
const JSON_CONTENT_TYPE = "application/json";

const createDefaultRateLimitMetadata = () => ({
  limit: 5,
  remaining: 5,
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

const readHeader = (request, name) => {
  const value = request?.headers?.[name];

  if (Array.isArray(value)) {
    return value[0] || "";
  }

  if (typeof value === "string") {
    return value;
  }

  return request?.headers?.get?.(name) || "";
};

const assertJsonRequest = (req) => {
  const contentType = readHeader(req, "content-type").toLowerCase();

  if (!contentType.includes(JSON_CONTENT_TYPE)) {
    const error = new Error("Content-Type must be application/json.");
    error.statusCode = 415;
    throw error;
  }
};

const readJsonBody = async (req) => {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }

  if (typeof req.body === "string" && req.body.trim()) {
    if (Buffer.byteLength(req.body, "utf8") > MAX_REQUEST_BODY_BYTES) {
      const error = new Error("Request body is too large.");
      error.statusCode = 413;
      throw error;
    }

    try {
      return JSON.parse(req.body);
    } catch {
      const error = new Error("Invalid JSON body.");
      error.statusCode = 400;
      throw error;
    }
  }

  const contentLength = Number(readHeader(req, "content-length"));

  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BODY_BYTES) {
    const error = new Error("Request body is too large.");
    error.statusCode = 413;
    throw error;
  }

  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const nextChunk = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += nextChunk.length;

    if (totalBytes > MAX_REQUEST_BODY_BYTES) {
      const error = new Error("Request body is too large.");
      error.statusCode = 413;
      throw error;
    }

    chunks.push(nextChunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      const error = new Error("Request body must be a JSON object.");
      error.statusCode = 400;
      throw error;
    }

    return parsed;
  } catch (parseError) {
    if (parseError?.statusCode) {
      throw parseError;
    }

    const invalidJsonError = new Error("Invalid JSON body.");
    invalidJsonError.statusCode = 400;
    throw invalidJsonError;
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

  if (req.method === "OPTIONS") {
    try {
      const { origin } = assertAllowedOrigin(req);
      applyCorsHeaders(res, origin);
      logger.complete(204, { outcome: "preflight_ok" });
      return res.status(204).end();
    } catch (error) {
      logger.complete(403, { outcome: "origin_rejected" });
      return res.status(403).json({
        error: "Origin is not allowed.",
      });
    }
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    logger.complete(405, { outcome: "method_not_allowed" });
    return res.status(405).json({
      error: "Method not allowed.",
    });
  }

  try {
    const { origin } = assertAllowedOrigin(req);
    applyCorsHeaders(res, origin);
    assertJsonRequest(req);

    const rateLimit = await waitlistRateLimit.check(req);
    setRateLimitHeaders(res, rateLimit);
    const body = parseWaitlistPayload(await readJsonBody(req));

    if (rateLimit.degradedFrom || rateLimit.storeErrorCode) {
      logger.info("rate_limit.degraded", {
        rateLimitStorage: rateLimit.storage,
        fallbackReason: rateLimit.fallbackReason,
        degradedFrom: rateLimit.degradedFrom,
        storeErrorCode: rateLimit.storeErrorCode,
      });
    }

    if (body[WAITLIST_HONEYPOT_FIELD]) {
      logger.complete(202, {
        outcome: "honeypot_rejected",
        rateLimitRemaining: rateLimit.remaining,
        rateLimitStorage: rateLimit.storage,
      });

      return res.status(202).json({
        ok: true,
        lead: {
          status: "accepted",
        },
      });
    }

    const lead = await createWaitlistLead({
      email: body.email,
      source: body.source,
    });

    logger.complete(200, {
      outcome: lead.wasDeduplicated ? "accepted_duplicate" : "accepted",
      emailHash: logger.redact(lead.email),
      source: body.source,
      rateLimitRemaining: rateLimit.remaining,
      rateLimitStorage: rateLimit.storage,
    });

    return res.status(200).json({
      ok: true,
      lead: {
        status: lead.status,
      },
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

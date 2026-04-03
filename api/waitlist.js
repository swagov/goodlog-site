import crypto from "node:crypto";
import { captureServerException, initializeServerMonitoring } from "../server/monitoring/sentry.server.js";
import { createRequestLogger } from "../server/observability/requestLogger.js";
import { createWaitlistLead } from "../server/services/waitlistService.js";
import { createRateLimit } from "../server/utils/rateLimit.js";

const waitlistRateLimit = createRateLimit({
  windowMs: 10 * 60 * 1000,
  maxRequests: 8,
  keyPrefix: "waitlist",
});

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
    logger.error("waitlist.submit_failed", error, {
      rateLimitStorage: error?.rateLimit?.storage,
      rateLimitCount: error?.rateLimit?.count,
    });

    await captureServerException(error, {
      route: "/api/waitlist",
      requestId,
      method: req.method,
      hasBody: Boolean(req.body),
    });

    const statusCode =
      typeof error?.statusCode === "number" && error.statusCode >= 400 && error.statusCode < 500
        ? error.statusCode
        : 500;

    return res.status(statusCode).json({
      error: statusCode < 500 ? error.message : "Unexpected server error.",
    });
  }
}

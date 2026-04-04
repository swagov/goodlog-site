import crypto from "node:crypto";
import { serverEnv } from "../config/env.js";
import { isVercelKvConfigured } from "../integrations/vercelKvRateLimitStore.js";

const FALLBACK_TTL_MS = 365 * 24 * 60 * 60 * 1000;
const dedupeBuckets = globalThis.__goodlogWaitlistDedupeBuckets || new Map();

globalThis.__goodlogWaitlistDedupeBuckets = dedupeBuckets;

const hashEmail = (email) =>
  crypto.createHash("sha256").update(String(email)).digest("hex");

const getDedupeKey = (emailHash) =>
  [
    serverEnv.kvRateLimitPrefix,
    serverEnv.deploymentEnvironment,
    "waitlist-dedupe",
    emailHash,
  ].join(":");

const rememberInMemory = (key) => {
  const now = Date.now();
  const expiresAt = dedupeBuckets.get(key);

  if (typeof expiresAt === "number" && expiresAt > now) {
    return {
      isDuplicate: true,
      storage: "memory_fallback",
    };
  }

  dedupeBuckets.set(key, now + FALLBACK_TTL_MS);
  return {
    isDuplicate: false,
    storage: "memory_fallback",
  };
};

const rememberInVercelKv = async (key) => {
  const response = await fetch(serverEnv.kvRestApiUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serverEnv.kvRestApiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      "SET",
      key,
      "1",
      "EX",
      String(Math.floor(FALLBACK_TTL_MS / 1000)),
      "NX",
    ]),
  });

  const responseBody = await response.json().catch(() => null);

  if (!response.ok || responseBody?.error) {
    const error = new Error(
      responseBody?.error || `Vercel KV waitlist dedupe request failed with status ${response.status}.`,
    );
    error.code = "KV_WAITLIST_DEDUPE_FAILED";
    throw error;
  }

  return {
    isDuplicate: responseBody?.result === null,
    storage: "vercel_kv",
  };
};

export const rememberWaitlistEmail = async (email) => {
  const key = getDedupeKey(hashEmail(email));

  if (isVercelKvConfigured()) {
    try {
      return await rememberInVercelKv(key);
    } catch {
      return rememberInMemory(key);
    }
  }

  return rememberInMemory(key);
};

import { serverEnv } from "../config/env.js";

const RATE_LIMIT_LUA_SCRIPT = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("PEXPIRE", KEYS[1], ARGV[1])
end
local ttl = redis.call("PTTL", KEYS[1])
return { current, ttl }
`;

export const isVercelKvConfigured = () =>
  Boolean(serverEnv.kvRestApiUrl && serverEnv.kvRestApiToken);

export const incrementVercelKvWindow = async ({ key, windowMs }) => {
  if (!isVercelKvConfigured()) {
    const error = new Error("Vercel KV rate limit store is not configured.");
    error.code = "KV_RATE_LIMIT_NOT_CONFIGURED";
    throw error;
  }

  const response = await fetch(serverEnv.kvRestApiUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serverEnv.kvRestApiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      "EVAL",
      RATE_LIMIT_LUA_SCRIPT,
      1,
      key,
      String(windowMs),
    ]),
  });

  const responseBody = await response.json().catch(() => null);

  if (!response.ok || responseBody?.error) {
    const error = new Error(
      responseBody?.error || `Vercel KV request failed with status ${response.status}.`,
    );
    error.code = "KV_RATE_LIMIT_REQUEST_FAILED";
    throw error;
  }

  const [countRaw, ttlRaw] = responseBody?.result || [];
  const count = Number(countRaw);
  const ttl = Number(ttlRaw);
  const resetAfterMs = ttl > 0 ? ttl : windowMs;

  if (!Number.isFinite(count) || count < 1) {
    const error = new Error("Vercel KV returned an invalid rate limit response.");
    error.code = "KV_RATE_LIMIT_INVALID_RESPONSE";
    throw error;
  }

  return {
    count,
    resetAfterMs,
    storage: "vercel_kv",
  };
};

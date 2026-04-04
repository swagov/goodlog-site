import dotenv from "dotenv";

const ENV_FILES_IN_PRIORITY_ORDER = [
  ".env.vercel.local",
  ".env.local",
  ".env",
];

for (const path of ENV_FILES_IN_PRIORITY_ORDER) {
  dotenv.config({ path, override: false });
}

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const toBoolean = (value, fallback = false) => {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  const normalized = String(value).trim().toLowerCase();

  if (["1", "true", "yes", "on"].includes(normalized)) {
    return true;
  }

  if (["0", "false", "no", "off"].includes(normalized)) {
    return false;
  }

  return fallback;
};

const toStringSet = (value) =>
  new Set(
    String(value || "")
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean),
  );

const deriveKvRestConfigFromRedisUrl = (...redisUrls) => {
  for (const rawValue of redisUrls) {
    if (!rawValue) {
      continue;
    }

    try {
      const parsed = new URL(rawValue);
      const token = parsed.password;
      const host = parsed.hostname;

      if (!token || !host) {
        continue;
      }

      return {
        url: `https://${host}`,
        token,
      };
    } catch {
      continue;
    }
  }

  return {
    url: "",
    token: "",
  };
};

const resolveDeploymentEnvironment = () => {
  const vercelEnvironment = process.env.VERCEL_ENV;

  if (vercelEnvironment === "production" || vercelEnvironment === "preview") {
    return vercelEnvironment;
  }

  if (process.env.NODE_ENV === "production") {
    return "production";
  }

  return "development";
};

const deploymentEnvironment = resolveDeploymentEnvironment();
const derivedKvRestConfig = deriveKvRestConfigFromRedisUrl(
  process.env.KV_URL,
  process.env.REDIS_URL,
);

const resolveAllowedOrigins = () => {
  const configuredOrigins = toStringSet(process.env.ALLOWED_ORIGINS);

  if (configuredOrigins.size > 0) {
    return configuredOrigins;
  }

  const defaultOrigins = new Set([
    "https://goodlog.app",
    "https://www.goodlog.app",
  ]);

  if (deploymentEnvironment !== "production") {
    defaultOrigins.add("http://localhost:3000");
    defaultOrigins.add("http://localhost:3001");
    defaultOrigins.add("http://localhost:4173");
    defaultOrigins.add("http://127.0.0.1:3000");
    defaultOrigins.add("http://127.0.0.1:3001");
    defaultOrigins.add("http://127.0.0.1:4173");
    defaultOrigins.add("http://127.0.0.1:5173");
    defaultOrigins.add("http://localhost:5173");
  }

  if (process.env.VERCEL_URL) {
    defaultOrigins.add(`https://${process.env.VERCEL_URL}`);
  }

  return defaultOrigins;
};

export const serverEnv = {
  nodeEnv: process.env.NODE_ENV || "development",
  vercelEnv: process.env.VERCEL_ENV || "",
  deploymentEnvironment,
  isProduction: deploymentEnvironment === "production",
  isPreview: deploymentEnvironment === "preview",
  isDevelopment: deploymentEnvironment === "development",
  airtablePat: process.env.AIRTABLE_PAT || "",
  airtableBaseId: process.env.AIRTABLE_BASE_ID || "",
  airtableWaitlistTableId: process.env.AIRTABLE_WAITLIST_TABLE_ID || "",
  airtableWaitlistType: process.env.AIRTABLE_WAITLIST_TYPE || "Individual",
  airtableWaitlistStatus: process.env.AIRTABLE_WAITLIST_STATUS || "New",
  airtableWaitlistSource: process.env.AIRTABLE_WAITLIST_SOURCE || "Landing page",
  kvRestApiUrl: process.env.KV_REST_API_URL || derivedKvRestConfig.url,
  kvRestApiToken: process.env.KV_REST_API_TOKEN || derivedKvRestConfig.token,
  kvRateLimitPrefix: process.env.KV_RATE_LIMIT_PREFIX || "goodlog:rate-limit",
  sentryDsn: process.env.SENTRY_DSN || "",
  sentryEnvironment: process.env.SENTRY_ENVIRONMENT || deploymentEnvironment,
  sentryTracesSampleRate: toNumber(process.env.SENTRY_TRACES_SAMPLE_RATE, 0),
  ignoreRateLimitErrors: toBoolean(process.env.IGNORE_RATE_LIMIT_ERRORS, true),
  allowedOrigins: resolveAllowedOrigins(),
};

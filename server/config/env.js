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

export const serverEnv = {
  nodeEnv: process.env.NODE_ENV || "development",
  vercelEnv: process.env.VERCEL_ENV || "",
  deploymentEnvironment,
  isProduction: deploymentEnvironment === "production",
  isPreview: deploymentEnvironment === "preview",
  isDevelopment: deploymentEnvironment === "development",
  airtablePat: process.env.AIRTABLE_PAT || "",
  airtableBaseId: process.env.AIRTABLE_BASE_ID || "app4lr2P09G0dLDTC",
  airtableWaitlistTableId: process.env.AIRTABLE_WAITLIST_TABLE_ID || "tblW8rMaVXZd54FxR",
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
};

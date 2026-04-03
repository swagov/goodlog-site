import dotenv from "dotenv";

dotenv.config({ path: ".env.vercel.local" });
dotenv.config({ path: ".env.local" });
dotenv.config();

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const serverEnv = {
  nodeEnv: process.env.NODE_ENV || "development",
  airtablePat: process.env.AIRTABLE_PAT || "",
  airtableBaseId: process.env.AIRTABLE_BASE_ID || "app4lr2P09G0dLDTC",
  airtableWaitlistTableId: process.env.AIRTABLE_WAITLIST_TABLE_ID || "tblW8rMaVXZd54FxR",
  airtableWaitlistType: process.env.AIRTABLE_WAITLIST_TYPE || "Individual",
  airtableWaitlistStatus: process.env.AIRTABLE_WAITLIST_STATUS || "New",
  airtableWaitlistSource: process.env.AIRTABLE_WAITLIST_SOURCE || "Landing page",
  kvRestApiUrl: process.env.KV_REST_API_URL || "",
  kvRestApiToken: process.env.KV_REST_API_TOKEN || "",
  kvRateLimitPrefix: process.env.KV_RATE_LIMIT_PREFIX || "goodlog:rate-limit",
  sentryDsn: process.env.SENTRY_DSN || "",
  sentryEnvironment: process.env.SENTRY_ENVIRONMENT || process.env.NODE_ENV || "production",
  sentryTracesSampleRate: toNumber(process.env.SENTRY_TRACES_SAMPLE_RATE, 0),
};

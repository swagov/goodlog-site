# Vercel Environment Variables

Set the following variables in the Vercel project for `Production`, `Preview`, and `Development` environments.

## Required

- `AIRTABLE_PAT`
- `AIRTABLE_BASE_ID`
- `AIRTABLE_WAITLIST_TABLE_ID`
- `AIRTABLE_WAITLIST_TYPE`
- `AIRTABLE_WAITLIST_STATUS`
- `AIRTABLE_WAITLIST_SOURCE`
- `ALLOWED_ORIGINS`
- `SENTRY_DSN`
- `VITE_SENTRY_DSN`

## Required for shared external rate limiting

- `KV_REST_API_URL`
- `KV_REST_API_TOKEN`
- `KV_RATE_LIMIT_PREFIX`

## Recommended

- `SENTRY_ENVIRONMENT`
- `SENTRY_TRACES_SAMPLE_RATE`
- `IGNORE_RATE_LIMIT_ERRORS`
- `VITE_SENTRY_ENVIRONMENT`
- `VITE_SENTRY_TRACES_SAMPLE_RATE`

## Notes

- `KV_REST_API_URL` and `KV_REST_API_TOKEN` should come from a Vercel KV / Upstash Redis integration.
- `ALLOWED_ORIGINS` should explicitly include `https://goodlog.app` and `https://www.goodlog.app`. Add preview URLs only where needed for non-production testing.
- If `KV_REST_API_URL` and `KV_REST_API_TOKEN` are absent, the server will derive them from `KV_URL` or `REDIS_URL` when those integration-provided variables are available.
- `KV_REST_API_READ_ONLY_TOKEN` is intentionally not used for rate limiting, because the limiter needs write access for atomic increments.
- `VERCEL_ENV` is injected by Vercel automatically and is used by the waitlist API to separate `production`, `preview`, and `development` rate-limit namespaces.
- Keep `SENTRY_ENVIRONMENT` and `VITE_SENTRY_ENVIRONMENT` aligned with the Vercel environment so preview deployments stay isolated from production monitoring noise.
- Set `AIRTABLE_WAITLIST_SOURCE=preview_waitlist` for `Preview` so pilot leads never blend into the production source label.
- Set `IGNORE_RATE_LIMIT_ERRORS=true` if you want rate-limited traffic to stay in structured logs but out of default Sentry error capture.
- Once these env vars are configured in Vercel, you can pull them locally with:

```bash
npx vercel env pull .env.vercel.local
```

- `.env.local` should remain a local override only, not the primary source of production configuration.

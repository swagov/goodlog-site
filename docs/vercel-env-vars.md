# Vercel Environment Variables

Set the following variables in the Vercel project for `Production`, `Preview`, and `Development` environments.

## Required

- `AIRTABLE_PAT`
- `AIRTABLE_BASE_ID`
- `AIRTABLE_WAITLIST_TABLE_ID`
- `AIRTABLE_WAITLIST_TYPE`
- `AIRTABLE_WAITLIST_STATUS`
- `AIRTABLE_WAITLIST_SOURCE`
- `SENTRY_DSN`
- `VITE_SENTRY_DSN`

## Required for shared external rate limiting

- `KV_REST_API_URL`
- `KV_REST_API_TOKEN`
- `KV_RATE_LIMIT_PREFIX`

## Recommended

- `SENTRY_ENVIRONMENT`
- `SENTRY_TRACES_SAMPLE_RATE`
- `VITE_SENTRY_ENVIRONMENT`
- `VITE_SENTRY_TRACES_SAMPLE_RATE`

## Notes

- `KV_REST_API_URL` and `KV_REST_API_TOKEN` should come from a Vercel KV / Upstash Redis integration.
- In the current Vercel CLI flow, `Preview` environment variables cannot be created for this project until a Git repository is connected. `Production` and `Development` variables can still be managed immediately.
- Once these env vars are configured in Vercel, you can pull them locally with:

```bash
npx vercel env pull .env.vercel.local
```

- `.env.local` should remain a local override only, not the primary source of production configuration.

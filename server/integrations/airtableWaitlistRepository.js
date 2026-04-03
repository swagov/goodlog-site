import { serverEnv } from "../config/env.js";

const AIRTABLE_API_ROOT = "https://api.airtable.com/v0";

export const createAirtableWaitlistRecord = async ({ email, source, locale, userAgent }) => {
  if (!serverEnv.airtablePat) {
    const error = new Error("Airtable PAT is not configured on the server.");
    error.statusCode = 503;
    throw error;
  }

  const response = await fetch(
    `${AIRTABLE_API_ROOT}/${serverEnv.airtableBaseId}/${serverEnv.airtableWaitlistTableId}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${serverEnv.airtablePat}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        records: [
          {
            fields: {
              Email: email,
              Type: serverEnv.airtableWaitlistType,
              Status: serverEnv.airtableWaitlistStatus,
              Source: serverEnv.airtableWaitlistSource,
              Notes: [
                `Source: ${source}`,
                `Locale: ${locale}`,
                `User Agent: ${userAgent}`,
              ].join("\n"),
            },
          },
        ],
      }),
    },
  );

  if (!response.ok) {
    const responseBody = await response.text();
    const error = new Error(`Airtable request failed with status ${response.status}: ${responseBody}`);
    error.statusCode = 502;
    throw error;
  }

  return response.json();
};

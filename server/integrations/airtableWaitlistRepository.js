import { serverEnv } from "../config/env.js";

const AIRTABLE_API_ROOT = "https://api.airtable.com/v0";

const assertAirtableConfiguration = () => {
  if (!serverEnv.airtablePat || !serverEnv.airtableBaseId || !serverEnv.airtableWaitlistTableId) {
    const error = new Error("Waitlist data store is not configured on the server.");
    error.statusCode = 503;
    throw error;
  }
};

const createAirtableRequestError = (status, code = "AIRTABLE_REQUEST_FAILED") => {
  const error = new Error("Waitlist data store request failed.");
  error.statusCode = 502;
  error.code = code;
  error.providerStatusCode = status;
  return error;
};

export const createAirtableWaitlistRecord = async ({ email }) => {
  assertAirtableConfiguration();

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
            },
          },
        ],
      }),
    },
  );

  if (!response.ok) {
    throw createAirtableRequestError(response.status);
  }

  return response.json();
};

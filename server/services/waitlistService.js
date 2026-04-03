import { normalizeEmail, validateEmail } from "../../src/shared/validation/email.js";
import { createAirtableWaitlistRecord } from "../integrations/airtableWaitlistRepository.js";

export const createWaitlistLead = async ({ email, source, locale, userAgent }) => {
  const validationError = validateEmail(email);

  if (validationError) {
    const error = new Error(validationError);
    error.statusCode = 400;
    throw error;
  }

  const normalizedEmail = normalizeEmail(email);

  await createAirtableWaitlistRecord({
    email: normalizedEmail,
    source,
    locale,
    userAgent,
  });

  return {
    email: normalizedEmail,
    status: "accepted",
  };
};

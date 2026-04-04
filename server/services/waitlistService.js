import { normalizeEmail, validateEmail } from "../../src/shared/validation/email.js";
import { createAirtableWaitlistRecord } from "../integrations/airtableWaitlistRepository.js";
import { rememberWaitlistEmail } from "../utils/waitlistDedupe.js";

export const createWaitlistLead = async ({ email, source }) => {
  const validationError = validateEmail(email);

  if (validationError) {
    const error = new Error(validationError);
    error.statusCode = 400;
    throw error;
  }

  const normalizedEmail = normalizeEmail(email);
  const dedupeState = await rememberWaitlistEmail(normalizedEmail);

  if (!dedupeState.isDuplicate) {
    await createAirtableWaitlistRecord({
      email: normalizedEmail,
    });
  }

  return {
    email: normalizedEmail,
    status: "accepted",
    wasDeduplicated: dedupeState.isDuplicate,
  };
};

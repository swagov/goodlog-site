import { normalizeEmail, validateEmail } from "../utils/validation";

export const submitWaitlistLead = async ({
  email,
  source = "website_waitlist",
  company = "",
}) => {
  const validationError = validateEmail(email);

  if (validationError) {
    const error = new Error(validationError);
    error.code = "VALIDATION_ERROR";
    throw error;
  }

  const normalizedEmail = normalizeEmail(email);
  let response;

  try {
    response = await fetch("/api/waitlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: normalizedEmail,
        source,
        company,
      }),
    });
  } catch {
    const error = new Error("We couldn't submit your request right now. Please try again in a moment.");
    error.code = "REMOTE_SUBMISSION_FAILED";
    throw error;
  }

  if (!response.ok) {
    const responseBody = await response.json().catch(() => ({}));
    const error = new Error(responseBody.error || "We couldn't submit your request right now.");
    error.code = response.status === 429 ? "RATE_LIMITED" : "REMOTE_SUBMISSION_FAILED";
    throw error;
  }

  return { mode: "remote" };
};

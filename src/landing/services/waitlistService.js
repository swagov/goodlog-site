import { WAITLIST_STORAGE_KEY } from "../constants/site";
import { normalizeEmail, validateEmail } from "../utils/validation";

const getStoredLeads = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(WAITLIST_STORAGE_KEY);
    return storedValue ? JSON.parse(storedValue) : [];
  } catch {
    return [];
  }
};

const setStoredLeads = (leads) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(leads));
};

const persistLeadLocally = (lead) => {
  const existingLeads = getStoredLeads();
  const deduplicatedLeads = existingLeads.filter((entry) => entry.email !== lead.email);
  deduplicatedLeads.unshift(lead);
  setStoredLeads(deduplicatedLeads.slice(0, 100));
};

export const submitWaitlistLead = async ({ email, source = "website_waitlist" }) => {
  const validationError = validateEmail(email);

  if (validationError) {
    const error = new Error(validationError);
    error.code = "VALIDATION_ERROR";
    throw error;
  }

  const normalizedEmail = normalizeEmail(email);
  const lead = {
    email: normalizedEmail,
    source,
    createdAt: new Date().toISOString(),
    locale:
      typeof navigator !== "undefined" ? navigator.language : "en",
    userAgent:
      typeof navigator !== "undefined" ? navigator.userAgent : "server",
  };

  try {
    const response = await fetch("/api/waitlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(lead),
    });

    if (!response.ok) {
      const responseBody = await response.json().catch(() => ({}));
      const error = new Error(responseBody.error || "We couldn't submit your request right now.");
      error.code = "REMOTE_SUBMISSION_FAILED";
      throw error;
    }

    persistLeadLocally({ ...lead, status: "submitted_remote" });
    return { mode: "remote" };
  } catch (error) {
    if (error.code === "VALIDATION_ERROR") {
      throw error;
    }

    persistLeadLocally({ ...lead, status: "pending_sync" });

    const fallbackError = new Error(
      "We couldn't reach the waitlist service right now. Your request was saved locally.",
    );
    fallbackError.code = "LOCAL_FALLBACK";
    throw fallbackError;
  }
};

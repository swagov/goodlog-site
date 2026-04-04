import { WAITLIST_STORAGE_KEY, WAITLIST_STORAGE_RETENTION_DAYS } from "../constants/site";
import { normalizeEmail, validateEmail } from "../utils/validation";

const WAITLIST_STORAGE_TTL_MS = WAITLIST_STORAGE_RETENTION_DAYS * 24 * 60 * 60 * 1000;

const getLeadExpiry = (lead) => {
  const expiresAt = lead?.expiresAt ? new Date(lead.expiresAt).getTime() : Number.NaN;

  if (Number.isFinite(expiresAt)) {
    return expiresAt;
  }

  const createdAt = lead?.createdAt ? new Date(lead.createdAt).getTime() : Number.NaN;
  return Number.isFinite(createdAt) ? createdAt + WAITLIST_STORAGE_TTL_MS : 0;
};

const pruneExpiredLeads = (leads) => {
  const now = Date.now();
  return leads.filter((lead) => getLeadExpiry(lead) > now);
};

const getStoredLeads = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(WAITLIST_STORAGE_KEY);
    const parsedValue = storedValue ? JSON.parse(storedValue) : [];
    const normalizedLeads = Array.isArray(parsedValue)
      ? parsedValue
      : Array.isArray(parsedValue?.leads)
        ? parsedValue.leads
        : [];
    const activeLeads = pruneExpiredLeads(normalizedLeads);

    if (activeLeads.length !== normalizedLeads.length) {
      window.localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(activeLeads));
    }

    return activeLeads;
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

const removeStoredLead = (email) => {
  const existingLeads = getStoredLeads();
  const remainingLeads = existingLeads.filter((entry) => entry.email !== email);

  if (remainingLeads.length !== existingLeads.length) {
    setStoredLeads(remainingLeads);
  }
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

    removeStoredLead(normalizedEmail);
    return { mode: "remote" };
  } catch (error) {
    if (error.code === "VALIDATION_ERROR") {
      throw error;
    }

    persistLeadLocally({
      ...lead,
      status: "pending_sync",
      expiresAt: new Date(Date.now() + WAITLIST_STORAGE_TTL_MS).toISOString(),
    });

    const fallbackError = new Error(
      `We couldn't reach the waitlist service right now. Your request was saved on this device for up to ${WAITLIST_STORAGE_RETENTION_DAYS} days.`,
    );
    fallbackError.code = "LOCAL_FALLBACK";
    throw fallbackError;
  }
};

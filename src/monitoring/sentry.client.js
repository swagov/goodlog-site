import * as Sentry from "@sentry/react";

let isInitialized = false;

export const initializeClientMonitoring = () => {
  const dsn = import.meta.env.VITE_SENTRY_DSN;

  if (!dsn || isInitialized) {
    return;
  }

  Sentry.init({
    dsn,
    environment: import.meta.env.VITE_SENTRY_ENVIRONMENT || "production",
    tracesSampleRate: Number(import.meta.env.VITE_SENTRY_TRACES_SAMPLE_RATE || 0),
    sendDefaultPii: false,
  });

  isInitialized = true;
};

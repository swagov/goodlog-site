import * as Sentry from "@sentry/react";

let isInitialized = false;
let isBoundaryListenerAttached = false;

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

  if (!isBoundaryListenerAttached && typeof window !== "undefined") {
    window.addEventListener("goodlog:error-boundary", (event) => {
      const detail = event?.detail || {};
      if (detail.error) {
        Sentry.captureException(detail.error, {
          extra: detail.errorInfo ? { componentStack: detail.errorInfo.componentStack } : undefined,
        });
      }
    });

    isBoundaryListenerAttached = true;
  }

  isInitialized = true;
};

import * as Sentry from "@sentry/node";
import { serverEnv } from "../config/env.js";

let isInitialized = false;

export const initializeServerMonitoring = () => {
  if (!serverEnv.sentryDsn || isInitialized) {
    return;
  }

  Sentry.init({
    dsn: serverEnv.sentryDsn,
    environment: serverEnv.sentryEnvironment,
    tracesSampleRate: serverEnv.sentryTracesSampleRate,
    sendDefaultPii: false,
  });

  isInitialized = true;
};

export const captureServerException = async (error, context = {}) => {
  if (!serverEnv.sentryDsn) {
    return;
  }

  Sentry.withScope((scope) => {
    Object.entries(context).forEach(([key, value]) => {
      if (value !== undefined) {
        scope.setExtra(key, value);
      }
    });
    Sentry.captureException(error);
  });

  await Sentry.flush(2000);
};

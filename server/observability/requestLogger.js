import crypto from "node:crypto";
import { serverEnv } from "../config/env.js";

const redactForLog = (value) => {
  if (!value) {
    return undefined;
  }

  return crypto.createHash("sha256").update(String(value)).digest("hex").slice(0, 16);
};

const writeLog = (level, payload) => {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    ...payload,
  };

  const serialized = JSON.stringify(entry);

  if (level === "error") {
    console.error(serialized);
    return;
  }

  console.info(serialized);
};

export const createRequestLogger = ({
  requestId,
  route,
  method,
  clientId,
}) => {
  const startedAt = Date.now();
  const sharedContext = {
    requestId,
    route,
    method,
    deploymentEnvironment: serverEnv.deploymentEnvironment,
    clientIdHash: redactForLog(clientId),
  };

  return {
    info(event, details = {}) {
      writeLog("info", {
        event,
        ...sharedContext,
        ...details,
      });
    },
    error(event, error, details = {}) {
      writeLog("error", {
        event,
        ...sharedContext,
        statusCode: error?.statusCode,
        errorName: error?.name || "Error",
        errorMessage: error?.message || "Unknown error",
        durationMs: Date.now() - startedAt,
        ...details,
      });
    },
    complete(statusCode, details = {}) {
      writeLog("info", {
        event: "request.complete",
        ...sharedContext,
        statusCode,
        durationMs: Date.now() - startedAt,
        ...details,
      });
    },
    requestId,
    redact: redactForLog,
  };
};

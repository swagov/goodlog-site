import { serverEnv } from "../config/env.js";

const readHeader = (request, name) => {
  const directValue = request?.headers?.[name];

  if (Array.isArray(directValue)) {
    return directValue[0] || "";
  }

  if (typeof directValue === "string") {
    return directValue;
  }

  return request?.headers?.get?.(name) || "";
};

const normalizeOrigin = (value) => {
  if (!value) {
    return "";
  }

  try {
    return new URL(value).origin;
  } catch {
    return "";
  }
};

export const getRequestOrigin = (request) => {
  const originHeader = readHeader(request, "origin");

  if (originHeader) {
    return normalizeOrigin(originHeader);
  }

  const refererHeader = readHeader(request, "referer");
  return normalizeOrigin(refererHeader);
};

export const assertAllowedOrigin = (request) => {
  const origin = getRequestOrigin(request);

  if (!origin) {
    if (serverEnv.isProduction) {
      const error = new Error("Origin header is required.");
      error.statusCode = 403;
      error.code = "ORIGIN_REQUIRED";
      throw error;
    }

    return { origin: "" };
  }

  if (!serverEnv.allowedOrigins.has(origin)) {
    const error = new Error("Origin is not allowed.");
    error.statusCode = 403;
    error.code = "ORIGIN_NOT_ALLOWED";
    throw error;
  }

  return { origin };
};

export const applyCorsHeaders = (response, origin) => {
  response.setHeader("Vary", "Origin");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Max-Age", "600");

  if (origin) {
    response.setHeader("Access-Control-Allow-Origin", origin);
  }
};

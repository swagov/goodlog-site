import { z } from "zod";
import {
  MAX_EMAIL_LENGTH,
  normalizeEmail,
  validateEmail,
} from "../../src/shared/validation/email.js";

const SOURCE_PATTERN = /^[a-z0-9_-]+$/i;

export const WAITLIST_HONEYPOT_FIELD = "company";

const formatZodIssues = (issues) =>
  issues
    .map((issue) => issue.message)
    .filter(Boolean)
    .join(" ");

export const WaitlistSchema = z
  .object({
    email: z
      .string({
        required_error: "Enter your email address.",
        invalid_type_error: "Enter your email address.",
      })
      .trim()
      .min(1, "Enter your email address.")
      .max(MAX_EMAIL_LENGTH, `Email address must be ${MAX_EMAIL_LENGTH} characters or fewer.`)
      .transform((value) => normalizeEmail(value))
      .superRefine((value, context) => {
        const validationError = validateEmail(value);

        if (validationError) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: validationError,
          });
        }
      }),
    source: z
      .string()
      .trim()
      .min(1, "Submission source is required.")
      .max(64, "Submission source is too long.")
      .regex(SOURCE_PATTERN, "Submission source contains invalid characters.")
      .optional()
      .default("marketing_waitlist_section"),
    [WAITLIST_HONEYPOT_FIELD]: z
      .string()
      .trim()
      .max(120, "Unexpected field value.")
      .optional()
      .default(""),
  })
  .strict();

export const parseWaitlistPayload = (payload) => {
  const result = WaitlistSchema.safeParse(payload);

  if (!result.success) {
    const error = new Error(formatZodIssues(result.error.issues) || "Invalid request payload.");
    error.statusCode = 400;
    error.code = "WAITLIST_PAYLOAD_INVALID";
    throw error;
  }

  return result.data;
};

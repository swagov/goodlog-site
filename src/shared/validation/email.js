export const MAX_EMAIL_LENGTH = 120;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const normalizeEmail = (value) => value.trim().toLowerCase();

export const validateEmail = (value) => {
  const normalizedEmail = normalizeEmail(value);

  if (!normalizedEmail) {
    return "Enter your email address.";
  }

  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    return "Enter a valid email address.";
  }

  if (normalizedEmail.length > MAX_EMAIL_LENGTH) {
    return "Email address is too long.";
  }

  return null;
};

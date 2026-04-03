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

  if (normalizedEmail.length > 254) {
    return "Email address is too long.";
  }

  return null;
};

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    String(email || "")
  );
}

export function isValidPhone(phone) {
  const digits = String(phone || "")
    .replace(/\D/g, "");

  return digits.length >= 10 &&
         digits.length <= 15;
}

export function cleanText(value, maxLength = 200) {
  return String(value ?? "")
    .trim()
    .slice(0, maxLength);
}

export function pickFields(source, fields) {
  return Object.fromEntries(
    fields
      .filter((field) =>
        Object.hasOwn(source, field)
      )
      .map((field) => [field, source[field]])
  );
}
export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone) {
  const digits = String(phone).replace(/\D/g, "");

  return digits.length >= 10 &&
         digits.length <= 15;
}

export function validateQuantity(quantity) {
  const value = Number(quantity);

  return (
    Number.isSafeInteger(value) &&
    value >= 1 &&
    value <= 999999
  );
}

export function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong"
  );
}
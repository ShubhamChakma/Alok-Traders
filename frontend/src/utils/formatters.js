export function formatPrice(price) {
  if (price === null || price === undefined) {
    return "Price on Request";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(price);
}

export function formatDate(date) {
  if (!date) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));
}

export function capitalize(text = "") {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
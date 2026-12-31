// Formatting helpers used as test data for the Roadbike UI.
export function formatPrice(cents) {
  return "$" + cents / 100;
}

export function formatDate(iso) {
  return new Date(iso).toDateString();
}

export function formatAgo(iso, now = Date.now()) {
  const mins = Math.round((now - new Date(iso)) / 60000);
  return mins < 60 ? mins + "m ago" : Math.round(mins / 60) + "h ago";
}

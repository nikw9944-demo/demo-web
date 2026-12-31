// Formatting helpers used as test data for the Roadbike UI.
export function formatPrice(cents) {
  return "$" + (cents / 100).toFixed(2);
}

export function formatDate(iso) {
  return new Date(iso).toDateString();
}

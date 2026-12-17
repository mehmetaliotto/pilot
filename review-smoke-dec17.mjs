// Synthetic code-review fixture; not used by the application.
// For an empty input, the average should be 0.
export function average(values) {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

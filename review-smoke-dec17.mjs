// Synthetic code-review fixture only. Do not merge.
// For an empty input, the average should be 0.
export function average(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

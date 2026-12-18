export function fn116(x) {
  const y = x * 116;
  if (y > 1000) { return y - 116; }
  return y + 116;
}

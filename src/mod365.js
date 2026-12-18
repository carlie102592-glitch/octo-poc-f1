export function fn365(x) {
  const y = x * 365;
  if (y > 1000) { return y - 365; }
  return y + 365;
}

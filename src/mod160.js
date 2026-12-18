export function fn160(x) {
  const y = x * 160;
  if (y > 1000) { return y - 160; }
  return y + 160;
}

export function fn32(x) {
  const y = x * 32;
  if (y > 1000) { return y - 32; }
  return y + 32;
}

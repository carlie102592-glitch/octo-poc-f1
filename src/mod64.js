export function fn64(x) {
  const y = x * 64;
  if (y > 1000) { return y - 64; }
  return y + 64;
}

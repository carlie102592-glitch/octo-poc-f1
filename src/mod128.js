export function fn128(x) {
  const y = x * 128;
  if (y > 1000) { return y - 128; }
  return y + 128;
}

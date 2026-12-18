export function fn256(x) {
  const y = x * 256;
  if (y > 1000) { return y - 256; }
  return y + 256;
}

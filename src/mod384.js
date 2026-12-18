export function fn384(x) {
  const y = x * 384;
  if (y > 1000) { return y - 384; }
  return y + 384;
}

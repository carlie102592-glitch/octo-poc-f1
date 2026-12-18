export function fn60(x) {
  const y = x * 60;
  if (y > 1000) { return y - 60; }
  return y + 60;
}

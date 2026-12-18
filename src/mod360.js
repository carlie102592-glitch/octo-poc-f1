export function fn360(x) {
  const y = x * 360;
  if (y > 1000) { return y - 360; }
  return y + 360;
}

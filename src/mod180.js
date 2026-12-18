export function fn180(x) {
  const y = x * 180;
  if (y > 1000) { return y - 180; }
  return y + 180;
}

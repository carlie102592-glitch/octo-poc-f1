export function fn100(x) {
  const y = x * 100;
  if (y > 1000) { return y - 100; }
  return y + 100;
}

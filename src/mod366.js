export function fn366(x) {
  const y = x * 366;
  if (y > 1000) { return y - 366; }
  return y + 366;
}

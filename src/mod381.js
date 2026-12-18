export function fn381(x) {
  const y = x * 381;
  if (y > 1000) { return y - 381; }
  return y + 381;
}

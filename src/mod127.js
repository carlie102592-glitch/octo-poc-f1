export function fn127(x) {
  const y = x * 127;
  if (y > 1000) { return y - 127; }
  return y + 127;
}

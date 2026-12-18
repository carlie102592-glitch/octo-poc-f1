export function fn255(x) {
  const y = x * 255;
  if (y > 1000) { return y - 255; }
  return y + 255;
}

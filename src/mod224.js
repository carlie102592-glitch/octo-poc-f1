export function fn224(x) {
  const y = x * 224;
  if (y > 1000) { return y - 224; }
  return y + 224;
}

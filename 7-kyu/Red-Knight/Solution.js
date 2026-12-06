function redKnight(n, p) {
  const x = 2 * p;
  const y = (n + p) % 2;
  return [y === 0 ? "White" : "Black", x];
}

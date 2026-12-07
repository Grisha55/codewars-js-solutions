function same(a, b) {
  if (a.length !== b.length) return false;

  const normalize = (arr) =>
    arr.map(([x, y]) => (x <= y ? `${x},${y}` : `${y},${x}`)).sort();

  const na = normalize(a);
  const nb = normalize(b);

  for (let i = 0; i < na.length; i++) {
    if (na[i] !== nb[i]) return false;
  }
  return true;
}

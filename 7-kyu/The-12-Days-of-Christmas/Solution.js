function comparator(a, b) {
  const extract = (s) => {
    if (s.startsWith("On the")) return Infinity;
    if (s.startsWith("a partridge")) return 1;
    return parseInt(s, 10);
  };

  return extract(b) - extract(a);
}

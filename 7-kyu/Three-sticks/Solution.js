function maxlen(l1, l2) {
  const candidates = [
    [0, 3],
    [1, 2],
    [2, 1],
    [3, 0],
  ];

  let best = 0;
  for (const [a, b] of candidates) {
    const x1 = a > 0 ? l1 / a : Infinity;
    const x2 = b > 0 ? l2 / b : Infinity;
    const x = Math.min(x1, x2);
    if (x > best) best = x;
  }

  return best;
}

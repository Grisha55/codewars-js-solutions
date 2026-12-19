function solve(a, b) {
  if (a.length < b.length) return 0;

  const countA = {};
  for (const c of a) countA[c] = (countA[c] || 0) + 1;

  const countB = {};
  for (const c of b) countB[c] = (countB[c] || 0) + 1;

  for (const key in countB) {
    if ((countA[key] || 0) < countB[key]) return 0;
  }

  return a.length - b.length;
}

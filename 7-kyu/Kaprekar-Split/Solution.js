function kaprekarSplit(n) {
  const sq = String(n * n);

  if (n === 1) return 0;

  for (let i = 1; i < sq.length; i++) {
    const left = Number(sq.slice(0, i));
    const right = Number(sq.slice(i));
    if (left + right === n) {
      return i;
    }
  }

  return -1;
}

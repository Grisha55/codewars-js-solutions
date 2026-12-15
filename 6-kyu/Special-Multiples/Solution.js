function countSpecMult(n, limit) {
  const primes = [];
  let candidate = 2;
  while (primes.length < n) {
    if (primes.every((p) => candidate % p !== 0)) {
      primes.push(candidate);
    }
    candidate++;
  }

  const product = primes.reduce((acc, p) => acc * p, 1);

  if (product >= limit) return 0;

  return Math.floor((limit - 1) / product);
}

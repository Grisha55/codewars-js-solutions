function f(d) {
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
  let minN = null;

  function dfs(currentD, primeIndex, maxFactor, currentN) {
    if (currentD === 1) {
      if (minN === null || currentN < minN) {
        minN = currentN;
      }
      return;
    }

    for (let i = 2; i <= currentD && i <= maxFactor; i++) {
      if (currentD % i === 0) {
        const nextN = currentN * BigInt(primes[primeIndex]) ** BigInt(i - 1);

        if (minN === null || nextN < minN) {
          dfs(currentD / i, primeIndex + 1, i, nextN);
        }
      }
    }
  }

  dfs(d, 0, d, 1n);

  return minN;
}

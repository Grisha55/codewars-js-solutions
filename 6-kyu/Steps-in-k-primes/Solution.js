function kprimesStep(k, step, start, nd) {
  const countPrimeFactors = (n) => {
    let count = 0;
    while (n % 2 === 0) {
      count++;
      n = n / 2;
    }
    for (let i = 3; i * i <= n; i += 2) {
      while (n % i === 0) {
        count++;
        n = n / i;
      }
    }
    if (n > 1) count++;
    return count;
  };

  const isKPrime = (n) => {
    return n >= 2 && countPrimeFactors(n) === k;
  };

  const result = [];
  for (let x = start; x <= nd - step; x++) {
    if (isKPrime(x) && isKPrime(x + step)) {
      result.push([x, x + step]);
    }
  }

  return result;
}

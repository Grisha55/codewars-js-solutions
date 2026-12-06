function onlyOddDigPrimes(n) {
  const isPrime = (x) => {
    if (x < 2) return false;
    if (x === 2 || x === 3) return true;
    if (x % 2 === 0 || x % 3 === 0) return false;
    for (let i = 5; i * i <= x; i += 6) {
      if (x % i === 0 || x % (i + 2) === 0) return false;
    }
    return true;
  };

  const isPureOdd = (x) => {
    for (const c of String(x)) {
      if (c === "0" || c === "2" || c === "4" || c === "6" || c === "8")
        return false;
    }
    return true;
  };

  const isPure = (x) => isPrime(x) && isPureOdd(x);

  const result = [];
  for (let i = 3; i <= n; i++) {
    if (isPure(i)) result.push(i);
  }

  const count = result.length;
  const largest = result[result.length - 1];

  let next = n + 1;
  while (!isPure(next)) next++;

  return [count, largest, next];
}

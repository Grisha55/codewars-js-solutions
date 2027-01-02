function longestCollatz(arr) {
  function collatzLength(n) {
    let count = 0;
    while (n !== 1) {
      if (n % 2 === 0) n = n / 2;
      else n = 3 * n + 1;
      count++;
    }
    return count;
  }

  let best = arr[0];
  let bestLen = collatzLength(arr[0]);

  for (let i = 1; i < arr.length; i++) {
    const len = collatzLength(arr[i]);
    if (len > bestLen) {
      bestLen = len;
      best = arr[i];
    }
  }

  return best;
}

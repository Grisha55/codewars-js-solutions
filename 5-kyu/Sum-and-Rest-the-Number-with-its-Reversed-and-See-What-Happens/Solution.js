const sequence = (() => {
  const cache = [];
  let current = 10;

  const reverse = (n) => {
    let r = 0;
    while (n > 0) {
      r = r * 10 + (n % 10);
      n = Math.floor(n / 10);
    }
    return r;
  };

  const isSpecial = (n) => {
    if (n % 10 === 0) return false;
    const rev = reverse(n);
    if (rev === n) return false;
    const diff = Math.abs(n - rev);
    return (n + rev) % diff === 0;
  };

  return (n) => {
    while (cache.length < n) {
      if (isSpecial(current)) cache.push(current);
      current++;
    }
    return cache[n - 1];
  };
})();

function sumDifRev(n) {
  return sequence(n);
}

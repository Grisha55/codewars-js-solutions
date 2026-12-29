function rounding(n, m) {
  const remainder = n % m;
  if (remainder === 0) return n;
  if (remainder * 2 === m) return n;
  return remainder * 2 < m ? n - remainder : n + (m - remainder);
}

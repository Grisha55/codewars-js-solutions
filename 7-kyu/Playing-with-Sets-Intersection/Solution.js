function inter(s1, s2) {
  const res = new Set();
  for (const el of s1) {
    if (s2.has(el)) {
      res.add(el);
    }
  }
  return res;
}

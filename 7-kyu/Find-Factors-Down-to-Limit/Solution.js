function factors(integer, limit) {
  const res = [];

  for (let i = limit; i <= integer; i++) {
    if (integer % i === 0) {
      res.push(i);
    }
  }

  return res;
}

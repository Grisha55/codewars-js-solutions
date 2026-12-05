function sequence(n) {
  const period = [0, 1, 1, 2, 0, 2, 2, 1];
  return period[(n - 1) % 8];
}

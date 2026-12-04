function racePodium(n) {
  const first = Math.ceil((n + 3) / 3);
  let second = first - 1;
  let third = n - first - second;

  if (third <= 0) {
    second--;
    third = n - first - second;
  }

  return [second, first, third];
}

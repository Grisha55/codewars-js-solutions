function pattern(n) {
  if (n <= 0) return "";

  const width = 2 * n - 1;
  const lines = [];

  for (let row = 1; row <= width; row++) {
    const k = row <= n ? row : 2 * n - row;
    const spaces = n - k;

    let digits = "";
    for (let d = 1; d <= k; d++) digits += d % 10;
    for (let d = k - 1; d >= 1; d--) digits += d % 10;

    lines.push(" ".repeat(spaces) + digits + " ".repeat(spaces));
  }

  return lines.join("\n");
}

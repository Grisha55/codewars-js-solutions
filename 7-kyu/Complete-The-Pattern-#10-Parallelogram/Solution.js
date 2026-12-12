function pattern(n) {
  if (n <= 0) return "";

  const digits = Array.from({ length: n }, (_, i) => (i + 1) % 10).join("");

  const lines = [];
  for (let i = 0; i < n; i++) {
    const left = " ".repeat(n - 1 - i);
    const right = " ".repeat(i);
    lines.push(left + digits + right);
  }

  return lines.join("\n");
}

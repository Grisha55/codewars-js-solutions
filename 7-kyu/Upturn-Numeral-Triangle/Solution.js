function pattern(n) {
  const lines = [];
  for (let i = 0; i < n; i++) {
    const digit = (i + 1) % 10;
    const count = n - i;
    const row = Array(count).fill(digit).join(" ");
    const spaces = " ".repeat(i + 1);
    lines.push(spaces + row);
  }
  return lines.join("\n");
}

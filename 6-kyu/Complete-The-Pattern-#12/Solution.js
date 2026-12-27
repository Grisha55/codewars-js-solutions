function pattern(n) {
  if (n < 1) return "";

  const width = 2 * n - 1;
  const lines = [];

  for (let row = 1; row <= width; row++) {
    const k = row <= n ? row : 2 * n - row;
    const digit = String(k % 10);
    const arr = new Array(width).fill(" ");

    arr[k - 1] = digit;
    const rightPos = width - k;
    if (rightPos !== k - 1) arr[rightPos] = digit;

    lines.push(arr.join(""));
  }

  return lines.join("\n");
}

function getW(height) {
  if (height < 2) return [];

  const width = 4 * height - 3;
  const result = [];
  const h = height - 1;

  for (let i = 0; i < height; i++) {
    const row = new Array(width).fill(" ");
    row[i] = "*";
    row[2 * h - i] = "*";
    row[2 * h + i] = "*";
    row[4 * h - i] = "*";
    result.push(row.join(""));
  }

  return result;
}

function directions(goal) {
  const counts = { N: 0, S: 0, E: 0, W: 0 };

  for (const dir of goal) {
    counts[dir]++;
  }

  const ns = counts.N - counts.S;
  const ew = counts.E - counts.W;

  const result = [];

  if (ns > 0) {
    result.push(...Array(ns).fill("N"));
  } else if (ns < 0) {
    result.push(...Array(-ns).fill("S"));
  }

  if (ew > 0) {
    result.push(...Array(ew).fill("E"));
  } else if (ew < 0) {
    result.push(...Array(-ew).fill("W"));
  }

  return result;
}

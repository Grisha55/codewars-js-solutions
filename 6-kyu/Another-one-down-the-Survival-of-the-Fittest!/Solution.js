function removeSmallest(n, arr) {
  if (n <= 0) return [...arr];
  if (n >= arr.length) return [];

  const indices = arr.map((_, i) => i);
  indices.sort((a, b) => arr[a] - arr[b] || a - b);

  const toRemove = new Set(indices.slice(0, n));

  return arr.filter((_, i) => !toRemove.has(i));
}

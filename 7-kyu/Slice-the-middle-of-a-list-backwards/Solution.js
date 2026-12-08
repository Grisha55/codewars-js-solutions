function reverseMiddle(arr) {
  const n = arr.length;
  const mid = Math.floor(n / 2);

  if (n % 2 === 0) {
    return [arr[mid], arr[mid - 1]];
  } else {
    return [arr[mid + 1], arr[mid], arr[mid - 1]];
  }
}

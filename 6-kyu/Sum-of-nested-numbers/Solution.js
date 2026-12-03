function sumNestedNumbers(arr, depth = 1) {
  let sum = 0;

  for (const el of arr) {
    if (typeof el === "number") {
      sum += el ** depth;
    } else if (Array.isArray(el)) {
      sum += sumNestedNumbers(el, depth + 1);
    }
  }

  return sum;
}

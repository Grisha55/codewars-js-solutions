function maxPossibleScore(obj, arr) {
  let res = 0;

  for (const key in obj) {
    if (arr.includes(key)) {
      res += obj[key] * 2;
    } else {
      res += obj[key];
    }
  }

  return res;
}

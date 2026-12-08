function recycleMe(recycle) {
  const res = [0, 0, 0];

  for (const num of recycle) {
    if (num > 0) {
      res[0] += 1;
    } else if (num === 0) {
      res[2] += 1;
    } else {
      res[1] += 1;
    }
  }

  return res;
}

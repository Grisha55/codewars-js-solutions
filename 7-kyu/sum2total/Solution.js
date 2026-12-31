function total(arr) {
  let res = [...arr];

  while (res.length > 1) {
    res = res.slice(0, -1).map((el, idx) => el + res[idx + 1]);
  }

  return res[0];
}

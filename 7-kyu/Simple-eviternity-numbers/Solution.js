function solve(a, b) {
  let cnt = 0;

  for (let i = a; i < b; i++) {
    const str = String(i);
    let count8 = 0,
      count5 = 0,
      count3 = 0;
    let valid = true;

    for (const c of str) {
      if (c === "8") count8++;
      else if (c === "5") count5++;
      else if (c === "3") count3++;
      else {
        valid = false;
        break;
      }
    }

    if (valid && count8 >= count5 && count5 >= count3) cnt++;
  }

  return cnt;
}

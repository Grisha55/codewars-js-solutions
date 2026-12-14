function babyCount(x) {
  const str = x.toLowerCase().replace(/[^bay]/g, "");

  let b = 0,
    a = 0,
    y = 0;
  for (const char of str) {
    if (char === "b") b++;
    else if (char === "a") a++;
    else if (char === "y") y++;
  }

  const babies = Math.min(Math.floor(b / 2), a, y);
  return babies > 0 ? babies : "Where's the baby?!";
}

function alphabetWar(fight) {
  const leftPower = { w: 4, p: 3, b: 2, s: 1, t: 0 };
  const rightPower = { m: 4, q: 3, d: 2, z: 1, j: 0 };
  const leftToRight = { w: "m", p: "q", b: "d", s: "z" };
  const rightToLeft = { m: "w", q: "p", d: "b", z: "s" };

  const arr = fight.split("");

  const result = arr.map((ch, i) => {
    if (ch === "t" || ch === "j") return ch;

    const l = arr[i - 1];
    const r = arr[i + 1];
    const hasT = l === "t" || r === "t";
    const hasJ = l === "j" || r === "j";

    if (hasT && hasJ) return ch;
    if (hasT) return rightToLeft[ch] || ch;
    if (hasJ) return leftToRight[ch] || ch;
    return ch;
  });

  let left = 0,
    right = 0;
  for (const ch of result) {
    if (leftPower[ch] !== undefined) left += leftPower[ch];
    else if (rightPower[ch] !== undefined) right += rightPower[ch];
  }

  return left > right
    ? "Left side wins!"
    : right > left
      ? "Right side wins!"
      : "Let's fight again!";
}

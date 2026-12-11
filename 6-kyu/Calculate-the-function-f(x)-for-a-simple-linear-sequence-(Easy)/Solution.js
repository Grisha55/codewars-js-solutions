function getFunction(sequence) {
  const n = sequence[1] - sequence[0];

  for (let i = 2; i < sequence.length; i++) {
    if (sequence[i] - sequence[i - 1] !== n) {
      return "Non-linear sequence";
    }
  }

  const m = sequence[0];

  let xPart = "";
  if (n === 0) {
    xPart = "";
  } else if (n === 1) {
    xPart = "x";
  } else if (n === -1) {
    xPart = "-x";
  } else {
    xPart = n + "x";
  }

  let mPart = "";
  if (m !== 0) {
    if (xPart === "") {
      // Только константа
      return `f(x) = ${m}`;
    }
    if (m > 0) {
      mPart = ` + ${m}`;
    } else {
      mPart = ` - ${Math.abs(m)}`;
    }
  }

  return `f(x) = ${xPart}${mPart}`;
}

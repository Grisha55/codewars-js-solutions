function pillow(s) {
  const [f, sec] = s;

  const len = Math.min(f.length, sec.length);

  for (let i = 0; i < len; i++) {
    if (f[i] === "n" && sec[i] === "B") {
      return true;
    }
  }

  return false;
}

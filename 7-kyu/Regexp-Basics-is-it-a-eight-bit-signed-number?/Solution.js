String.prototype.signedEightBitNumber = function () {
  const s = String(this);
  if (s === "-0") return false;
  if (!/^-?(0|[1-9]\d*)$/.test(s)) return false;
  const n = Number(s);
  return n >= -128 && n <= 127;
};

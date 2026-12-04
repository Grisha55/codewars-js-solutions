Array.prototype.sum = function () {
  return this.length > 0 ? this.reduce((a, n) => a + n, 0) : 0;
};

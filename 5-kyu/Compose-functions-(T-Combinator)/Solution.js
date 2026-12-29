var compose = function (n, ...fns) {
  return fns.reduce((acc, fn) => fn(acc), n);
};

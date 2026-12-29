function curryPartial(fn, ...args) {
  const isCurried = fn.__arity !== undefined;
  const arity = isCurried ? fn.__arity : fn.length;
  const baseArgs = isCurried ? fn.__args : [];
  const collected = [...baseArgs, ...args];

  if (collected.length >= arity) {
    const target = isCurried ? fn.__fn : fn;
    return target(...collected.slice(0, arity));
  }

  const next = (...more) => {
    const all = [...collected, ...more];
    if (all.length >= arity) {
      const target = isCurried ? fn.__fn : fn;
      return target(...all.slice(0, arity));
    }
    return curryPartial(next, ...more);
  };

  next.__arity = arity;
  next.__args = collected;
  next.__fn = isCurried ? fn.__fn : fn;

  return next;
}

function chain(functions) {
  function createChain(calls) {
    const obj = {
      execute() {
        if (calls.length === 0) return undefined;

        const [firstFn, firstArgs] = calls[0];
        let result = functions[firstFn](...firstArgs);

        for (let i = 1; i < calls.length; i++) {
          const [fn, args] = calls[i];
          result = functions[fn](result, ...args);
        }

        return result;
      },
    };

    for (const name of Object.keys(functions)) {
      obj[name] = (...args) => createChain([...calls, [name, args]]);
    }

    return obj;
  }

  return createChain([]);
}

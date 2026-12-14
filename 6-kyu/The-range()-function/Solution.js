function range(...args) {
  let start = 0;
  let stop;
  let step = 1;

  if (args.length === 1) {
    stop = args[0];
  } else if (args.length === 2) {
    start = args[0];
    stop = args[1];
  } else {
    start = args[0];
    stop = args[1];
    step = args[2];
  }

  if (step === 0) {
    const count = stop - start;
    if (count <= 0) return [];
    return Array(count).fill(start);
  }

  const result = [];
  if (step > 0) {
    for (let i = start; i < stop; i += step) {
      result.push(i);
    }
  } else {
    for (let i = start; i > stop; i += step) {
      result.push(i);
    }
  }

  return result;
}

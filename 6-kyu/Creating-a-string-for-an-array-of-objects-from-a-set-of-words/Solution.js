function wordsToObject(input) {
  const arr = input.split(" ");
  const res = [];

  for (let i = 0; i < arr.length; i += 2) {
    res.push(`{name : '${arr[i]}', id : '${arr[i + 1]}'}`);
  }

  return `[${res.join(", ")}]`;
}

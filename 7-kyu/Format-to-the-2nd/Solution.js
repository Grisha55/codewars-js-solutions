function printNums(...args) {
  let maxLen = 0;
  const strArr = [...args].map(String);

  for (const arg of strArr) {
    maxLen = Math.max(arg.length, maxLen);
  }

  let res = "";

  for (const arg of strArr) {
    const s = "0".repeat(maxLen - arg.length) + arg + "\n";
    res += s;
  }

  return res.slice(0, res.length - 1);
}

function getFreeUrinals(urinals) {
  if (urinals.includes("11")) return -1;

  let cnt = 0;
  const arr = urinals.split("");

  for (let i = 0; i < arr.length; i++) {
    if (
      arr[i] === "0" &&
      (i === 0 || arr[i - 1] !== "1") &&
      (i === arr.length - 1 || arr[i + 1] !== "1")
    ) {
      arr[i] = "1";
      cnt++;
    }
  }

  return cnt;
}

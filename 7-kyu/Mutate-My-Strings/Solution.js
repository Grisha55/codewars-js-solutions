function mutateMyStrings(s1, s2) {
  const arr = s1.split("");
  const result = [s1];
  for (let i = 0; i < s2.length; i++) {
    if (arr[i] !== s2[i]) {
      arr[i] = s2[i];
      result.push(arr.join(""));
    }
  }
  return result.join("\n") + "\n";
}

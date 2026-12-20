function tiyFizzBuzz(sentence) {
  const vowels = "aeiouAEIOU";
  let res = "";

  for (const c of sentence) {
    if (c >= "A" && c <= "Z") {
      if (vowels.includes(c)) {
        res += "Iron Yard";
      } else {
        res += "Iron";
      }
    } else if (c >= "a" && c <= "z") {
      if (vowels.includes(c)) {
        res += "Yard";
      } else {
        res += c;
      }
    } else {
      res += c;
    }
  }

  return res;
}

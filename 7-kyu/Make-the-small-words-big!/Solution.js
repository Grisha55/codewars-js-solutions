function smallWordHelper(sentence) {
  return sentence
    .split(" ")
    .map((s) => (s.length <= 3 ? s.toUpperCase() : s.replace(/[aioue]/gi, "")))
    .join(" ");
}

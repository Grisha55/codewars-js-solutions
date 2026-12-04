function charCheck(text, max, spaces) {
  const target = spaces ? text : text.replace(/ /g, "");

  if (target.length <= max) {
    return [true, target];
  }

  return [false, target.slice(0, max)];
}

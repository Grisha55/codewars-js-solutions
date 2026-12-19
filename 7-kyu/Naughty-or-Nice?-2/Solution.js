function whatListAmIOn(actions) {
  let nice = 0;
  let naughty = 0;

  for (const s of actions) {
    const l = s[0].toLowerCase();
    if ("bfk".includes(l)) {
      naughty++;
    } else if ("gsn".includes(l)) {
      nice++;
    }
  }
  if (naughty >= nice) {
    return "naughty";
  } else {
    return "nice";
  }
}

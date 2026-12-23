function menStillStanding(cards) {
  let playersA = 11;
  let playersB = 11;
  const state = {};

  for (const card of cards) {
    const team = card[0];
    const number = card.slice(1, -1);
    const color = card.slice(-1);
    const key = team + number;

    if (state[key] === 2) continue;

    if (color === "R") {
      state[key] = 2;
      if (team === "A") playersA--;
      else playersB--;
    } else if (color === "Y") {
      if (state[key] === 1) {
        state[key] = 2;
        if (team === "A") playersA--;
        else playersB--;
      } else {
        state[key] = 1;
      }
    }

    if (playersA < 7 || playersB < 7) break;
  }

  return [playersA, playersB];
}

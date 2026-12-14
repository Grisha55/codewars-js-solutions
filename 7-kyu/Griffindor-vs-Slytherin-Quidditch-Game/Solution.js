function gameWinners(gryffindor, slytherin) {
  const grif = gryffindor[0] + (gryffindor[1] === "yes" ? 150 : 0);
  const slyt = slytherin[0] + (slytherin[1] === "yes" ? 150 : 0);

  if (grif > slyt) {
    return "Gryffindor wins!";
  } else if (grif === slyt) {
    return `It's a draw!`;
  } else {
    return "Slytherin wins!";
  }
}

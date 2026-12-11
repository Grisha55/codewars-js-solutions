function montyHall(people, prize) {
  const winners = prize.filter((door) => door !== people).length;

  return Math.round((winners / prize.length) * 100);
}

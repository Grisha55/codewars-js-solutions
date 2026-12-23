function findCaterer(budget, people) {
  if (people <= 0 || budget < 15 * people) return -1;

  const cost1 = 15 * people;
  const cost2 = 20 * people;
  const cost3 = 30 * people * (people > 60 ? 0.8 : 1);

  if (budget >= cost3) return 3;
  if (budget >= cost2) return 2;
  if (budget >= cost1) return 1;
  return -1;
}

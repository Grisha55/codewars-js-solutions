function cookingTime(neededPower, minutes, seconds, power) {
  const need = Number(neededPower.replace("W", ""));
  const have = Number(power.replace("W", ""));

  const totalSeconds = minutes * 60 + seconds;
  const newSeconds = Math.ceil(totalSeconds * (need / have));

  const m = Math.floor(newSeconds / 60);
  const s = newSeconds % 60;

  return `${m} minutes ${s} seconds`;
}

String.prototype.toSeconds = function () {
  const match = /^(\d{2}):(\d{2}):(\d{2})$/.exec(this);

  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);

  if (minutes > 59 || seconds > 59) return null;

  return hours * 3600 + minutes * 60 + seconds;
};

function onLine(points) {
  if (points.length <= 2) return true;

  const [x0, y0] = points[0];
  let dx = 0,
    dy = 0;

  for (let i = 1; i < points.length; i++) {
    if (points[i][0] !== x0 || points[i][1] !== y0) {
      dx = points[i][0] - x0;
      dy = points[i][1] - y0;
      break;
    }
  }

  if (dx === 0 && dy === 0) return true;

  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    if (dx * (y - y0) !== dy * (x - x0)) {
      return false;
    }
  }

  return true;
}

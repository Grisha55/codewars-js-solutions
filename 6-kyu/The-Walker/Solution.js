function solve(a, b, c, alpha, beta, gamma) {
  const pi = 3.14159265358979323846;
  const toRad = (deg) => (deg * pi) / 180;

  const a1 = toRad(alpha);
  const a2 = toRad(90 + beta);
  const a3 = toRad(180 + gamma);

  const Ax = a * Math.cos(a1);
  const Ay = a * Math.sin(a1);

  const Bx = Ax + b * Math.cos(a2);
  const By = Ay + b * Math.sin(a2);

  const Cx = Bx + c * Math.cos(a3);
  const Cy = By + c * Math.sin(a3);

  const dist = Math.sqrt(Cx * Cx + Cy * Cy);
  const distRounded = Math.round(dist);

  let angle = (Math.atan2(Cy, Cx) * 180) / pi;
  if (angle < 0) angle += 360;

  const degrees = Math.floor(angle);
  const minutesFull = (angle - degrees) * 60;
  const minutes = Math.floor(minutesFull);
  const seconds = Math.floor((minutesFull - minutes) * 60);

  return [distRounded, degrees, minutes, seconds];
}

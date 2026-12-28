function cupVolume(d1, d2, height) {
  const R = d1 / 2;
  const r = d2 / 2;
  return ((Math.PI * height) / 3) * (R * R + R * r + r * r);
}

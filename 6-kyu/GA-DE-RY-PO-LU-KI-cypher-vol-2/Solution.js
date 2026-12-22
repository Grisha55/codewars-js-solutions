function transform(message, key) {
  const map = {};

  for (let i = 0; i < key.length; i += 2) {
    const a = key[i];
    const b = key[i + 1];
    map[a] = b;
    map[b] = a;
    map[a.toUpperCase()] = b.toUpperCase();
    map[b.toUpperCase()] = a.toUpperCase();
  }

  return message
    .split("")
    .map((c) => (c in map ? map[c] : c))
    .join("");
}

function encode(message, key) {
  return transform(message, key);
}

function decode(message, key) {
  return transform(message, key);
}

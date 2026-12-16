function breakCaesar(message) {
  const wordsSet = new Set(WORDS);
  const clean = message.toLowerCase().replace(/[^a-z]/g, " ");
  const totalWords = clean.split(" ").filter(Boolean).length;

  let bestShift = 0;
  let bestScore = -1;

  for (let shift = 0; shift <= 25; shift++) {
    let decrypted = "";
    for (const ch of clean) {
      if (ch >= "a" && ch <= "z") {
        decrypted += String.fromCharCode(
          ((ch.charCodeAt(0) - 97 - shift + 26) % 26) + 97,
        );
      } else {
        decrypted += ch;
      }
    }

    const words = decrypted.split(" ").filter(Boolean);
    let score = 0;
    for (const w of words) if (wordsSet.has(w)) score++;

    if (score > bestScore) {
      bestScore = score;
      bestShift = shift;
      if (score === totalWords) break;
    }
  }

  return bestShift;
}

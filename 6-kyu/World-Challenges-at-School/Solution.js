function wantedWords(n, m, forbid_list) {
  const vowels = new Set(["a", "e", "i", "o", "u"]);
  const forbidden = new Set(forbid_list);

  return wordList.filter((word) => {
    let v = 0;
    let c = 0;

    for (const ch of word) {
      if (forbidden.has(ch)) return false;
      if (vowels.has(ch)) v++;
      else c++;
    }

    return v === n && c === m;
  });
}

function sortIt(s, n) {
  return s
    .split(", ")
    .sort((a, b) => {
      const charA = a[n - 1].toLowerCase();
      const charB = b[n - 1].toLowerCase();
      if (charA !== charB) return charA < charB ? -1 : 1;
      const wordA = a.toLowerCase();
      const wordB = b.toLowerCase();
      return wordA < wordB ? -1 : wordA > wordB ? 1 : 0;
    })
    .join(", ");
}

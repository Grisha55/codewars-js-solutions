function solvePuzzle(clues) {
  const N = 7;

  const topClues = clues.slice(0, N);
  const rightClues = clues.slice(N, 2 * N);
  const bottomClues = clues.slice(2 * N, 3 * N).reverse();
  const leftClues = clues.slice(3 * N, 4 * N).reverse();

  const countVisible = (arr) => {
    let max = 0,
      visible = 0;
    for (let x of arr) {
      if (x > max) {
        max = x;
        visible++;
      }
    }
    return visible;
  };

  const perms = [];
  const generate = (curr, used) => {
    if (curr.length === N) {
      perms.push([...curr]);
      return;
    }
    for (let i = 1; i <= N; i++) {
      if (!used.has(i)) {
        used.add(i);
        curr.push(i);
        generate(curr, used);
        curr.pop();
        used.delete(i);
      }
    }
  };
  generate([], new Set());

  const filterPerms = (a, b) =>
    perms.filter((p) => {
      if (a !== 0 && countVisible(p) !== a) return false;
      if (b !== 0 && countVisible([...p].reverse()) !== b) return false;
      return true;
    });

  const rowPerms = [];
  for (let r = 0; r < N; r++)
    rowPerms.push(filterPerms(leftClues[r], rightClues[r]));

  const colPerms = [];
  for (let c = 0; c < N; c++)
    colPerms.push(filterPerms(topClues[c], bottomClues[c]));

  const grid = Array.from({ length: N }, () => Array(N).fill(0));

  const solve = (filledRows) => {
    if (filledRows === N) return true;

    let bestRow = -1;
    let minOptions = Infinity;

    for (let r = 0; r < N; r++) {
      if (grid[r][0] !== 0) continue;

      let options = 0;
      for (const row of rowPerms[r]) {
        let valid = true;
        for (let c = 0; c < N; c++) {
          let colValid = false;
          for (const cp of colPerms[c]) {
            if (cp[r] === row[c]) {
              colValid = true;
              break;
            }
          }
          if (!colValid) {
            valid = false;
            break;
          }
        }
        if (valid) options++;
      }

      if (options < minOptions) {
        minOptions = options;
        bestRow = r;
      }
    }

    if (bestRow === -1) return false;

    for (const row of rowPerms[bestRow]) {
      let valid = true;
      const nextColPerms = [];

      for (let c = 0; c < N; c++) {
        const val = row[c];
        const validColPerms = colPerms[c].filter((p) => p[bestRow] === val);
        if (validColPerms.length === 0) {
          valid = false;
          break;
        }
        nextColPerms.push(validColPerms);
      }

      if (valid) {
        grid[bestRow] = row;
        const oldColPerms = [...colPerms];
        for (let c = 0; c < N; c++) colPerms[c] = nextColPerms[c];

        if (solve(filledRows + 1)) return true;

        for (let c = 0; c < N; c++) colPerms[c] = oldColPerms[c];
        grid[bestRow] = Array(N).fill(0);
      }
    }
    return false;
  };

  solve(0);
  return grid;
}

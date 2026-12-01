var midpointSum = function (n) {
    for (let i = 1; i < n.length - 1; i++) {
        const l = [...n].slice(0, i).reduce((n, a) => a + n, 0);
        const r = [...n].slice(i + 1).reduce((n, a) => a + n, 0);

        if (l === r) {
            return i;
        }
    }

    return null;
};

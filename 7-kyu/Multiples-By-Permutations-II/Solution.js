function findLowestInt(k) {
    let num = k;
    let num2 = k + 1;
    let lowestInt;

    const haveSameDigits = (el1, el2) =>
        String(el1).split("").sort().join("") ===
        String(el2).split("").sort().join("");

    for (let i = 1; i < 10000000000; i++) {
        if (haveSameDigits(num * i, num2 * i)) {
            return i;
        }
    }

    return lowestInt;
}

function getFactors(n) {
    const factors = [];
    let num = n;
    for (let i = 2; i * i <= num; i++) {
        while (num % i === 0) {
            factors.push(i);
            num = Math.floor(num / i);
        }
    }
    if (num > 1) factors.push(num);
    return factors;
}

function getAllPrimeFactors(n) {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 1) return [];
    if (n === 1) return [1];
    return getFactors(n);
}

function getUniquePrimeFactorsWithCount(n) {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 1) return [[], []];
    if (n === 1) return [[1], [1]];
    const factors = getFactors(n);
    const unique = [];
    const counts = [];
    for (const f of factors) {
        if (unique.length > 0 && unique[unique.length - 1] === f) {
            counts[counts.length - 1]++;
        } else {
            unique.push(f);
            counts.push(1);
        }
    }
    return [unique, counts];
}

function getUniquePrimeFactorsWithProducts(n) {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 1) return [];
    if (n === 1) return [1];
    const [unique, counts] = getUniquePrimeFactorsWithCount(n);
    return unique.map((p, i) => p ** counts[i]);
}

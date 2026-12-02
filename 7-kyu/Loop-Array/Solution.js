function loopArr(arr, direction, steps) {
    const n = arr.length;
    const k = steps % n;

    if (k === 0) return [...arr];

    if (direction === "left") {
        return [...arr.slice(k), ...arr.slice(0, k)];
    } else {
        return [...arr.slice(n - k), ...arr.slice(0, n - k)];
    }
}

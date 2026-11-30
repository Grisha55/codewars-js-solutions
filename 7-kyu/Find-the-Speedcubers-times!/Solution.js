function cubeTimes(times) {
    const sortedTimes = [...times].sort((a, b) => a - b);
    console.log(sortedTimes);
    const middleSum = +(
        sortedTimes
            .slice(1, sortedTimes.length - 1)
            .reduce((n, a) => a + n, 0) / 3
    ).toFixed(2);
    const lowestTime = sortedTimes[0];

    return [middleSum, lowestTime];
}

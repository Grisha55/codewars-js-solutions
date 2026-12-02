function palindrome(num) {
    if (typeof num !== "number" || num < 0) return "Not valid";

    let cnt = 0;
    let strNum = String(num);

    for (let i = 0; i < strNum.length; i++) {
        for (let j = i + 2; j <= strNum.length; j++) {
            const s = strNum.slice(i, j);
            if (s === [...s].reverse().join("")) {
                cnt++;
            }
        }
    }

    return cnt;
}

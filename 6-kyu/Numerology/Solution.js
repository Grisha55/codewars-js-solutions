function solution(date) {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const yyyy = String(date.getFullYear()).padStart(4, "0");

  const str = mm + dd + yyyy;

  let sum = 0;
  for (const ch of str) {
    sum += Number(ch);
    if (sum >= 10) sum -= 9;
  }

  return sum;
}

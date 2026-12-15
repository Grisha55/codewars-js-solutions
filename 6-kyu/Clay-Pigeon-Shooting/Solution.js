function shoot(x) {
  let pit = 0;
  let phil = 0;

  for (const arr of x) {
    if (arr[1]) {
      pit += arr[0].P1.split("").filter((s) => s === "X").length * 2;
      phil += arr[0].P2.split("").filter((s) => s === "X").length * 2;
    } else {
      pit += arr[0].P1.split("").filter((s) => s === "X").length;
      phil += arr[0].P2.split("").filter((s) => s === "X").length;
    }
  }

  if (pit > phil) {
    return "Pete Wins!";
  } else if (pit === phil) {
    return "Draw!";
  } else {
    return "Phil Wins!";
  }
}

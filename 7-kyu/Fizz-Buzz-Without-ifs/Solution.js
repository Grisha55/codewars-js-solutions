const fizzBuzz = (n) => {
  return n % 3 === 0 || n % 5 === 0
    ? n % 3 === 0 && n % 5 === 0
      ? "FizzBuzz"
      : n % 3 === 0
        ? "Fizz"
        : n % 5 === 0
          ? "Buzz"
          : 0
    : n;
};

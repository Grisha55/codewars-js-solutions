function reverseFizzBuzz(array) {
    let fizz;
    let buzz;
    let fizzBuzz;

    for (let i = 0; i < array.length; i++) {
        if (array[i] === "Fizz" && !fizz) {
            fizz = i + 1;
        } else if (array[i] === "Buzz" && !buzz) {
            buzz = i + 1;
        } else if (array[i] === "FizzBuzz" && !fizzBuzz) {
            fizzBuzz = i + 1;
        }
    }

    if (fizz && buzz) {
        return [fizz, buzz];
    } else if (!fizz && !buzz && fizzBuzz) {
        return [fizzBuzz, fizzBuzz];
    } else if (fizz && fizzBuzz && !buzz) {
        return [fizz, fizzBuzz];
    } else {
        return [buzz, fizzBuzz];
    }
}

const fibonacci = function(countArg) {
    // checks argument's type and makes sure we use / single argument! :)
    // a number throughout rest of the function.
    let count;
    if (typeof countArg !== 'number') {
        count = parseInt(countArg);
    } else {
        count = countArg;
    }

    if (count < 0) return "OOPS";
    if (count === 0) return 0;

    let firstPrev = 1;
    let secondPrev = 0;

    for (let i = 2; i <= count; i++) {
        let current = firstPrev + secondPrev; // starting the accumulated value with the first number
        secondPrev = firstPrev; // incrementing the next value to sum with the previous one
        firstPrev = current; // updating the value of the number so far with the sum of the previous ones
    }

    return firstPrev;

};

// Another way to do it is by using an iterative approach with an array containing two values, 0 and 1.
// const fib = [0, 1];
// for (let i = 2; i <= count; i++) {
//    fib[i] = fib[i - 1] + fib[i - 2];
// }
// return fib[count];

module.exports = fibonacci;

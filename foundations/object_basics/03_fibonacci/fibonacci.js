const fibonacci = function (n) {
    if (n < 0) {
        return "OOPS";
}

  let prev = 0;
  let next = 1;
  const arr = [prev, next];

  for (let i = 2; i <= n; i++) {
    arr.push(prev + next);
    [prev, next] = [next, prev + next];
  }
  return arr[n];
};

// Do not edit below this line
module.exports = fibonacci;

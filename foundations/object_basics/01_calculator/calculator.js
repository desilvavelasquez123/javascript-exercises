const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const sum = function (arr) {
  let arraySum = 0;
  /* for (const item of arr)
    arraySum += item;
  return arraySum; */
  
  for (let i = 0; i < arr.length; i++)
    arraySum += arr[i];
  return arraySum;
  };

const multiply = function (arr) {
  let arrayMultiplied = 1;
  for (let i = 0; i < arr.length; i++)
    arrayMultiplied *= arr[i];
  return arrayMultiplied;
};

const power = function (a, b) {
  return a ** b;
};

const factorial = function (num) {
  let valueToFactor = 1;
  for (let i = num; i > 0; i--)
    valueToFactor *= i;
  return valueToFactor;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};

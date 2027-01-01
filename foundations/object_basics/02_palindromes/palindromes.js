const palindromes = function (str) {
    let cleanedStr = str.toLowerCase().replace(/[^a-zA-Z0-9]/g, ""); //regex invalid character replacement and case insensitizing?!
    cleanedStr = cleanedStr
        .split("")
        .reverse()
        .join("");
    let left = 0;
    let right = cleanedStr.length - 1;

    while (left < right) {
        if (cleanedStr[left] !== cleanedStr[right]) {
            return false;
        }
        left++;
        right--;
    }

    return true;
};


// Do not edit below this line
module.exports = palindromes;

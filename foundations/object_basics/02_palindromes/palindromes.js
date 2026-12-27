const palindromes = function (str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--){
        reversed += str.charAt(i);
    }
    return str === reversed;
};

// Do not edit below this line
module.exports = palindromes;

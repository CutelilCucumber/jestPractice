export function capitalize(str){
if (typeof str !== "string") throw new Error("String is expected");

return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverseString(str){
if (typeof str !== "string") throw new Error("String is expected");

let strToArr = [...str];
let returnArr = [];
for (let i = 0; i < strToArr.length; i++){
    returnArr[i] = strToArr[strToArr.length-1-i];
}

return JSON.stringify(returnArr.join(''));
}

export function calculator(){
    function add(x, y){
        if (!y || typeof x !== "number" || typeof y !== "number") throw new Error("Missing argument")
        return (x+y);
    }
    function subtract(x, y){
        if (!y || typeof x !== "number" || typeof y !== "number") throw new Error("Missing argument")
        return (x-y);
    }
    function multiply(x, y){
        if (!y || typeof x !== "number" || typeof y !== "number") throw new Error("Missing argument")
        return (x*y);
    }
    function divide(x, y){
        if (!y || typeof x !== "number" || typeof y !== "number") throw new Error("Missing argument")
        return (x/y);
    }

    return {
        add,
        subtract,
        multiply,
        divide
    }
}

export function caesarCipher(str, shift){
    if (typeof str !== "string") throw new Error("Input string required")
    if (!shift) return str;

    let alphabet = 'abcdefghijklmnopqrstuvwxyz'

    let upperAlphabet = [...alphabet.toUpperCase()];
    alphabet = [...alphabet];
    
    let strToArr = [...str]
    let returnArr = [];
        for (let i = 0; i < strToArr.length; i++){
        if (alphabet.includes(strToArr[i])) returnArr[i] = alphabet[((alphabet.indexOf(strToArr[i])+shift)%26)];
        else if (upperAlphabet.includes(strToArr[i])) returnArr[i] = upperAlphabet[((upperAlphabet.indexOf(strToArr[i])+shift)%26)];
        else returnArr[i] = strToArr[i];
    }

    return JSON.stringify(returnArr.join(''));
}

export function analyzeArray(arr){
    
let numArr = []
for (let i = 0; i < arr.length; i++){
    if (typeof arr[i] == 'number') numArr.push(arr[i]);
}
if (numArr.length == 0) throw new Error("An array of nums is required");

let min = numArr[0];
let max = numArr[0];
let length = numArr.length;
let sum = numArr[0];
for (let i = 1; i < length; i++){
    if (min > numArr[i]) min = numArr[i];
    if (max < numArr[i]) max = numArr[i];
    sum += numArr[i];
}
let average = sum/length;
return { average, min, max, length}
}
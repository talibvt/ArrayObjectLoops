let number1 = 153;
let sum1 = 0;
let digits1 = number1.toString().split("");
for (let i = 0; i < digits1.length; i++) {
    let digit = Number(digits1[i]);
    let cube = digit * digit * digit;
    sum1 += cube;
}
console.log("153 Armstrongdur?", sum1 === number1);

let number2 = 123;
let sum2 = 0;
let digits2 = number2.toString().split("");
for (let i = 0; i < digits2.length; i++) {
    let digit = Number(digits2[i]);
    let cube = digit * digit * digit;
    sum2 += cube;
}
console.log("123 Armstrongdur?", sum2 === number2);
console.log("");


for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
        console.log(i + " × " + j + " = " + (i * j));
    }
    console.log(""); 
}


let arr = [203, 19, 2, 13, 196, 86, 35, 77];
let max = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
}
console.log("Arraydə ən böyük ədəd:", max);
console.log("");



let numberToCheck1 = 19;
let found1 = false;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === numberToCheck1) {
        found1 = true;
        break;
    }
}
console.log("Arraydə 19 var?", found1);

let numberToCheck2 = 100;
let found2 = false;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === numberToCheck2) {
        found2 = true;
        break;
    }
}
console.log("Arraydə 100 var?", found2);
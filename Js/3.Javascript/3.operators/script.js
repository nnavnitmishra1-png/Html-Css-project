const a = 5;
const b = 9;
console.log(a - b)

// increment++ and decrement operator--

let t = 100;
console.log("t : " + t)
console.log("t++ : ", t++)
console.log("++t : ", ++t)

let v = 500;
console.log("v : " + v)
console.log("v-- :", v--);
console.log("--v: " + --v); 

// Exponential operator 

let x = 3;
let y = 2
const result = x**y
console.log("result of exponent is: ", result);

// assigned operators
// double equals == (irrespective of datatype just depends on variable or value or data)
// triple equals === (depends on datatype and value both)

let l = 5;
let k = '5';
console.log("double equal if value of a and b are equal: ", l==k) // similarly !==
console.log("triple equal if value and datatype of a and b are equal: ", l===k) // similarly !=== 

// logical or and Not operators

let o = true;
let p = false;
console.log("if both o and p are same: ", o && p)

console.log("if both o and p are same : ", o || p) // or operator only true if both inputs are true

const h = false
console.log(!h);  // Not operator only 1 input

// ternary operator 

const candidateage = 20;
candidateage>18 ? console.log("eligible to vote :-)") : console.log("not eligible to vote :-(")

// switch case 

const score = 70;

switch(score){

    case 50:
        console.log("c");
        break;

    case 70:
        console.log("B")
        break;

    case 90:
        console.log("A+")
        break;

    default:
        console.log("needs to improve a lot")
}

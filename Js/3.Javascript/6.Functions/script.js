// normal summation of 2 variable without using functions:-

let a = 10, b = 12;
result = a + b;
console.log("summation of two numbers casually is: ", result)

// summation of 2 variable using functions definition and function call
// 1. THis type of function is called as Named functions

function summation(l, k){  // here function is defined using random variables in it
    // l and k are the random selected variables that are only bounded within
    //  this particular defined function and cannot be used apart this function
    result = l + k;
    console.log("summation of 2 integers using functions is: ", result);
}

summation(3.5, 6.7);  // here function is called loading with parameters
// ONce a function is defined the method can be used anywhere to perform the defined task inside the function

const c = 12
const d = 65
summation(c, d); // this calls the defined function to perform the task

// 2. THis type of function is called  as anonymous function or expression function
// this function is not like named function this must be defined first and then can be called for performing tasks

let summation1 = function(t, y){  // function has no name and is stored and defined in a variable 
    const result = t + y;
    return result;
}

console.log("summation in the anonymous functions: ", summation1(4.5, 5.4)); // function call

// 3. nested functions
// this type of functions encapsulate namespace and constraint the parameters within the functions

function insquare(x, y){
    const a = square(x)
    const b = square(y)

    function square(num){  // here num is x and y as initialized above
        return num * num;
    }
    return a + b;
}
// from this function no method can be called from the inner defined function as its restricted
console.log("the sum of insquare function paramters is: ", insquare(4, 5)) 

// 4. ARROW functions

const greet = (count) => {  // function def
    console.log("hello all!", count);
}
greet(10);  // function call

const square = (num)  => num * num; // a single line implementation of arrow functions
console.log("square using arrow fn: ", square(3));

// -------------------- ADVANCED functions -------------------------//

// Callback functions

const calculate = (a, b, operation) => {
    return operation(a, b);
}

const callbacksummation = calculate(2, 4, function(n1, n2){  // method 1 using anonymous functions
    return n1 + n2;
})
console.log(callbacksummation);

console.log(calculate(10, 9, function(n1, n2){
    return n1 - n2;
}))

function multiplication(a, b){ // method 2 using named function
    return a * b;
}
const mul = calculate(a, b, multiplication);
console.log(mul)

/// array callback function ///

const arr = [1, 4, 5 , -4, -7, 8, 10, -11]
console.log("the array we have for demonstration of array callback function is :", arr);

arr.forEach((num,  index) => {
    console.log("numbers: ", num, "index of numbers: ", index) // printing all the elements of the array
})
 
const sortarr = arr.sort();
console.log("sorted array: ", sortarr);

const printfirstnegativenum = (num) => num < 0;  // method 1
// const printfirstnegativenum = (num) => {
//     return num < 0;
// } // method 2
// console.log(printfirstnegativenum);

const resultarr = sortarr.find(printfirstnegativenum)
console.log(resultarr)
const resultindex = sortarr.findIndex(printfirstnegativenum);
console.log(resultindex);

// ----------------- complete callback functions ----------------------------------//

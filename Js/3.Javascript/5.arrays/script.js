let studentarray = [1, 4, 5, true, 'hellonavnit']
console.log(studentarray[3]);
console.log(typeof(studentarray[4])); // o must be small

let FunctionalArray = [function dummyfunction() {console.log("dummy functions")}, {name: "navnit mishra", age : 19}]
console.log(FunctionalArray[1]);

studentarray[2] = "changed element";  // it updates the array 
console.log(studentarray);

console.log("array length of functional array is: ", FunctionalArray.length);
console.log(studentarray.indexOf(true));  // O must be capital

console.log(studentarray.includes("changed element"));  // includes is the keyword that confirms
//  if the particular element is present in the array 

// now printing the modified array 

console.log(studentarray);
console.log(studentarray.push("lenovoideapadsi3"));  // push keyword is used to add the element in the array at the end of array
console.log(studentarray)
console.log(studentarray.unshift("Laptop"));  // unshift is used to add the element in the first position [0]

console.log(studentarray);
studentarray.pop();  // pop removes the last element of the array from the array 

console.log(studentarray); 
studentarray.shift(); // shift removes the first element from the array
console.log(studentarray);

let marks = [23, 34, 21, 17, 13, 64, 67]
console.log(marks);
marks.sort(); // this is acending sorting of the integers inside the array
console.log(marks)

let subarray = marks.slice(0, 4); // this slices cut the array into two parts according to the position added
console.log(subarray);



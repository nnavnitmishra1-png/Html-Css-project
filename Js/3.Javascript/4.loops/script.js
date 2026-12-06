// for loop - use this loop only when the iteration is given

for(let i = 14; i<= 18; i++){
    console.log("hello lets begin the loop based counting: ", i)
}  // this was about increment loop

for(var i = 20; i > 0; i--){
    console.log("lets decrease the counting: ", i)
}  // this was about decrement loop

//  if no conditions added in the for loop the site will crash causing infinite loop

// while loop - no iteration just condition and termination

let count = 0;
while(count<= 4){
    console.log(count)
    count++
}

// do-while loop do-states paramters and increment/decrement of the data inside do
// while-containns the condition till how many increments the do statement will run

let l = 0;
do{
    console.log("length : ", l)
    l++
}
while(l<= 50);

// continue and break keyword

let x = 0;
while(x <= 10){
    x++;
    if(x==3){
        continue  // this will skip a particular entity to print in the loop and rest of parameters will execute
    }
    if(x==7){
        break  // this keyword will break the loop once the condition is satisfied
    }
    console.log("values of x: ", x)
}
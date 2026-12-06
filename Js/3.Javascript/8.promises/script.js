const ticket = new Promise(function (resolve, reject) {  // new keyword is used to initialize a promise 
    const isonboarded = true;
    if(true){
        resolve("you are eligible to onboard")
    }
    else{
        reject("you are not eligible to onboard");
    }
})

ticket.then((data) => {  // then resembles with resolve 
    console.log("yayy!! ", data);
}).catch((data) => {  // catch resembles with reject 
    console.log("oh no!");
}).finally((data)  => {  // finally is the universal statement that is declared in any conditions
    console.log("the flight is ready to take off tie your seat belts! ");
})

// ------------------------------------------------------------
// using promises in deep nested callback functions

function getcandies(){
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            const candies = "🍭";
            resolve(candies);
        }, 3000)
    })
}

function handoverkeys(candies){  // we put method candies init to keep carryover the callback function so that if calling this function call previous one too
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const keys = candies + "🔑🔑";
            reject(keys);  // catches the error and prints the statement while function call
        }, 3000)
    })
}

function onboardingflight(keys){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const onboarded = keys + "🏠🏠🏠";
            resolve(onboarded);
        }, 3000)
    })
}

// this is deep chained link callbacks method 
// getcandies()
// .then((candies) => {
//     console.log("here is your candy ready! ", candies);
//     return handoverkeys(candies); 
// })
// .then((keys)  => {
//     console.log("here are the keys to the room", keys);
//     return onboardingflight(keys);
// })
// .then((onboarded) => {
//     console.log("you can onboard sir! ", onboarded);
// })
// .catch((error) => {
//     console.log("suspected unexpected error", error );
// })
// .finally(() => {
//     console.log("have a good day with your successful onboarding!!");
// })


// Asynchronous-Await method to call the functions
async function onboardclient(){
    try{
        const candies = await getcandies();
        console.log("here preparing your candies sir!", candies);

        const keys = await handoverkeys(candies);
        console.log("here are the keys for your room sir! ", keys);

        const onboarded = await onboardingflight(keys);
        console.log("here we go! you are ready to onnboard your room sir! ", onboarded);
    }

    catch(error){
        console.log("some suspectious error has been occured", error);
    }
    console.log("have a good day! ");
}

onboardclient();
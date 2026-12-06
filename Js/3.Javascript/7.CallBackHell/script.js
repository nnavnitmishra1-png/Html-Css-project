console.log("one")
setTimeout(function(){   // setTimeout is an inbuilt function of js
    console.log("two");  // syntax of using this inbuilt function
}, 2000)
setTimeout(function(){
    console.log("three")
}, 3000)

function getcandies(callback1){
    setTimeout(() => {
        const candies = "🍭";
        console.log("preparing candy for you!", candies);
        callback1(candies);
        // return candies;  // we are returning nothing so it shows undefined 
    }, 5000)
}

function getkeys(candies, callback2){
    setTimeout(() => {
        const keys = "🔑";
        console.log("please wait getting your keys.", keys)
        callback2(keys);
    },5000)
}

function onboardinghotel(keys, callback3){  // keys and callbacks are the method inside  a function that are used inside the function
    setTimeout(() => {  // setting timeout builtinn function syntax inside a function
        const onboarding = "🏠";
        console.log("pls wait checking your hotel bookings", onboarding);
        callback3(onboarding);
    }, 6000)
}

getcandies((candies) => {
    getkeys(candies,  (keys) => {
        onboardinghotel(keys, (onboarding) => {
            console.log("you can check in sir!", onboarding);  // nested call back functions 
        })
    })
})
// console.log(getcandies());
"use strict";
let message1 = "hello";
//strict data type
// message1 = 2; //gives compiler error
message1 = "Raya";
let ageofme = 43;
let isNotActive = false;
let arryNumber = [1, 2, 3, 4];
let data = "ghjgfdgf 687 787";
data = 42; //due to any is can reassing to any other data type
console.log(data);
//1. comile file  >npx tsc DemoTS.ts   
// 2. run  > node Demo.ts
//function
function add(a, b) {
    return a + b;
}
console.log(add(3, 4));
add(3, 4);
//object
let user = { name: "chinna", age: 34 };
//user.location = "hyderabad"     retrun compiler error
//add the contract parameter to add new variable
let userNew = { ...user, location: "hyderabd" };
console.log(userNew);

//* Javascript Variables *//

// Types of variables in js :- 
// let, const
// var(not recommended)

//? let :-

// Variables declared with let have Block Scope

// Variables declared with let must be Declared before use

// Variables declared with let cannot be Redeclared in the same scope

let name = "sumit"
// name = "vivek" // reassign
// let name = "sam"  // can't redeclared
let age = 20

console.log(name, age)

//? const :-

// Variables defined with const cannot be Redeclared

// Variables defined with const cannot be Reassigned

// Variables defined with const have Block Scope

const accountId = 1352
// accountId = 3262 // can't reassign value in const
console.log(accountId)

const PI = 3.14;
console.log(PI)

// incorrect
// const PI;
// PI = 3.14

//? var:- 
// var are redeclared and reassign

var userEmail = "sumitx@gmail.com"
var userEmail = "xyz@gmail.com"
console.log(userEmail)


//* understanding block scope

{
    var a = 10;
    let b = 20;
    const c = 30;
}
console.log(a) // 10
console.log(b) // error
console.log(c) // error


//! some question practice
//? Question 1. What will this code print?
// let age = 20;
// age = 25;
// console.log(age);
//* output: 25


//? Question 2. What happens here?
// const city = "Patna";
// city = "Delhi";
// console.log(city);
//* output: error

//? Question 3. What will this print?
// var x = 10;
// var x = 20;
// console.log(x);
//* output: 20

//? Question 4. Which declaration should you generally use for a shopping cart count that changes?
// cart count changes when products are added

// var
//* let
// const

//? Question 5. What happens here?
// {
//   let score = 100;
// }
// console.log(score);
//* output: error

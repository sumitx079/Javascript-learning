//*----------------> DataTypes <---------------------

// Two types of datatypes in JS:- Primitive and Reference datatypes

//? Primitive Datatypes:-

// Number :- a number representing a numric value
// Bigint :- a number representing a large integer
// String :- a text of characters enclosed in quotes
// Boolean :- represent true or false
// Undefined :- a variable with no assigned value
// Null :- a standalone value
// Symbol :- for uniqueness

//* Number

let length = 14;
let age = 20;
// console.log(length,age)

//* Bigint

let bigNumber = 123423423235235235235233521n;
let y = BigInt("3423423423223333333354444442")
// console.log(x)
// console.log(y)

//* Boolean

// let isLoggedIn = true
// console.log(isLoggedIn)

//* Undefined

let car;
let house;
// console.log(car)

//* Null
let temperature = null
// console.log(temperature)

//* Symbol

const id1 = Symbol('123')
const id2 = Symbol('123')

// console.log(id1 === id2) // false


//? Refrence Datatypes:-

// Object :- {}
// Array :- []
// Function :- ()


//* Object
const person = {
    firstName: "sumit",
    lastName: "kumar"
}
// console.log(person)

//* Array
const cars = ["volvo", "bmw", "tesla"]
// console.log(cars)

//* Function
const greet = function () {
    console.log("Welcome")
}

// greet()


console.log(typeof bigNumber)
console.log(typeof temperature) // null typeof --> object

console.log(typeof greet) // function
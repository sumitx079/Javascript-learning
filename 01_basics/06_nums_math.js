//******************** Number **************

const score = 400
// console.log(score)

const balance = new Number(100)
// console.log(balance)

// console.log(balance.toString().length)
// console.log(balance.toFixed(2))

const otherNumber = 123.8966
// console.log(otherNumber.toPrecision(3))


const hundreds = 100000
// console.log(hundreds.toLocaleString('en-IN'))

// console.log(Number.MAX_SAFE_INTEGER)



//******************** Math **************


// console.log(Math)

// console.log(Math.abs(-4))
// console.log(Math.round(5.4))
// console.log(Math.ceil(5.8))
// console.log(Math.floor(5.7))
// console.log(Math.min(2,45,3,6,4))
// console.log(Math.max(2,45,13,6,4))

console.log(Math.random()) // 0 to 1 value
console.log(Math.floor((Math.random() * 10) + 1))

const min = 10
const max = 20

console.log(Math.floor((Math.random() * (max - min + 1)) + min))

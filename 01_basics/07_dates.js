let myDate = new Date()
// console.log(myDate.toString())
// console.log(myDate.toDateString())
// console.log(myDate.toLocaleString())

// let myCreatedDate = new Date(2026, 11, 24)
// console.log(myCreatedDate.toDateString())
let myCreatedDate = new Date("12-24-2026")
console.log(myCreatedDate.toLocaleString())

let myTimeStamp = Date.now()
// console.log(myTimeStamp)
// console.log(myCreatedDate.getTime())
// console.log(Math.floor(Date.now()/1000))


console.log(myDate.getDate())
console.log(myDate.getMonth() + 1)





let d1 = new Date()
let d2 = new Date('2026-12-24')
let d3 = new Date(2026,11,25)
console.log(d3)

console.log(d1.getFullYear())
console.log(d1.getMonth() + 1)
console.log(d1.getDate())
console.log(d1.getDay())
console.log(Math.floor(d1.getTime()/1000/60/60/24))
console.log(d1.getHours())
console.log(d1.getMinutes())
console.log(d1.getSeconds())

d3.setFullYear(2027)
d3.setMonth(4)
d3.setDate(1)
d3.setHours(10)
d3.setMinutes(30)

console.log(d3.toDateString())
console.log(d3.toTimeString())


let d4 = new Date('2006-06-30')
let d5 = new Date('2026-05-20')

let ms = d5 - d4
// console.log(ms/1000/60/60/24/365)

console.log(d1.toLocaleString())

console.log(d1.toLocaleString('default',
    {
        weekday: 'long',
        day: '2-digit',
        month: "long",
        year:"numeric"
    }
))

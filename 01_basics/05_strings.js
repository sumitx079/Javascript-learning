// A javascript string is zero or more characters written inside quotes.

let carName1 = "volvo c39"; // double quotes
let carName2 = 'volvo c83'; // single quotes

//? Template Strings
//Template Strings allow variables in strings

let myCars = `${carName1} is my favourite car`
// console.log(myCars)



//* String Methods
// javascript strings are primitive and immutable: all string methods produce a new string without altering the original string.


//? String Length
let text = `abcdefghijklmnopqrstuvwxyz`
// console.log(text.length)

//? charAt()
// The charAt() method returns the character at a specified index (position) in a string

let gameName = "sumitx079"
// console.log(gameName.charAt(3)) // i
// console.log(gameName.charAt(8)) // 9

//? at() 
// The at() method is a new addition to JavaScript.It allows the use of negative indexes while charAt() do not.

// console.log(gameName.at(3)) // i
// console.log(gameName.at(-5)) // t

//? indexOf()
//The indexOf() method returns the index (position) of the first occurrence of a string in a string, or it returns -1 if the string is not found:

// console.log(gameName.indexOf('i')) // 3

//? Property Access []
// console.log(gameName[0]) //s
// console.log(gameName[110]) //undefined

//? concat()
// concat() joins two or more strings.

let text1 = "hello";
let text2 = "world"
let text3 = text1.concat(" ", text2)
// console.log(text3)

//? slice()
//slice() extracts a part of a string and returns the extracted part in a new string.The method takes 2 parameters: start position, and end position (end not included).

let fruits = "apple, banana, kiwi"
let part = fruits.slice(7, 13);
let negPart = fruits.slice(-12, -6);
// console.log(part)
// console.log(negPart)

//? substring()
//The difference is that start and end values less than 0 are treated as 0 in substring().

let str = "apple, banana, kiwi"
let newString = str.substring(7, 13)
// console.log(newString)

//? converting to Upper and Lower Case

let upperCase = "sumit"
let lowerCase = "SUMIT"
// console.log(upperCase.toUpperCase())
// console.log(lowerCase.toLowerCase())

//? trim()

// let gameName = "    sumitx079   "
// console.log(gameName)
// console.log(gameName.trim())


//? replace()
let url = "https://sumit.com/sumit%20kumar"
// console.log(url.replace("%20","-"))

//? split()
// a string can be converted to an array with the split() methods.

let str1 = "hello everyone"
let myArr = str1.split(" ")
// console.log(myArr)


console.log("JavaScript Connected!");


// reg function


// function greet() {
//     console.log("Hello Class!");
// };

// greet();

// let greet = function () {
//     console.log("Hello World!");
// };


// greet();


// arrow function


// let greet = () => {
//     console.log("Arrow Function");
// }

// greet();

// single params 

// const greet = name => {
//     console.log("Hello " + name);
// };

// greet("Meer");


// const add = (a, b) => a + b;

// console.log(add(20, 40));


// let person = {
//     name: "Meer",

//     greet: function () {
//         console.log(this.name);
//     }
// };

// person.greet();

// let person1 = {
//     name: "Meer",
//     greet: () => {
//         console.log(this.name);
//     }
// };

// person1.greet();

// function add() {
//     console.log(arguments);
// };

// add(10, 20, 30);


// const addition = () => {
//     console.log(arguments);
// };

// addition(10, 20, 30, 40);


// let person = {
//     name: "Meer",

//     greet: function () {
//         setTimeout(function () {
//             console.log(this.name);
//         }, 1000);
//     }
// };

// person.greet();


// let person = {
//     name: "Meer",

//     greet: function () {
//         setTimeout(() => {
//             console.log(this.name);
//         }, 10000)
//     }
// };

// person.greet()


// Primitive Data Types


// String

// let name = "Meer";

// // Number

// let age = 26;

// // Boolean

// let isStudent = false;

// // Undefined

// let city; 

// // Null

// let salary = null;

// // Symbol

// let id = Symbol("id");

// // BigInt

// let bigNumber = 12345678901234567890n;

// // immutable


// let name = "Meer";

// name[0] = "Q";

// name = "Quais"

// console.log(name);


// objects ===> non-primitive data type/value


// object 
// Arrays
// Function
// Dates
// Maps
// Sets

// let person = {
//     name: "Meer",
//     age: 26
// };


// person.age = "27"

// person.city = "Karachi"

// console.log(person);


// var a = 10;

// var b = a;

// b = 20;

// console.log(a);
// console.log(b);


// let person1 = {
//     name: "Meer"
// };

// let person2 = person1;

// person2.name = "Ayan";

// console.log(person1.name);
// console.log(person2.name);


// let numbers1 = [10, 20, 30];

// let numbers2 = numbers1;

// numbers2.push(40);

// console.log(numbers1);
// console.log(numbers2);



// var x = 10;
// var y = x;

// y = 50;

// console.log(x);

// let obj1 = {
//     score: 10
// }

// let obj2 = obj1;

// obj2.score = 50;

// console.log(obj1.score);


// let person = {
//     name:"Meer"
// };

// person = null;


// Shallow vs Deep Copies


// Shallow Copy 

let person1 = {
    name: "Meer",
    age: 26,
    address: {
        city: "Karachi",
        country: "Pakistan"
    }
};

let person2 = { ...person1 };

person2.name = "Ahmed"
person2.address.city = "Lahore"

console.log(person1.name);
console.log(person1.address.city);
console.log(person2.name);
console.log(person2.address.city);

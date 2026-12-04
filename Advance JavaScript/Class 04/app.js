console.log("JavaScript Connected!");


// Execution Context

// 1. GEC ===> Global Execution Context
// 2. FEC ===> Funtion Execution Context



// 1. Creation Phase
// 2. Execution Phase


//      Creation Phase

// Global Execution Context create hota hai.
// variables hoisted
// function declartions are hoisted

// console.log(a);

// var a = 5;
// function greet() {
//     console.log("Hello");
// }

// console.log(a);

// GEC


// a: undefined
// greet:function

// Execution Phase

// code line by line execute ho raha hota hai.
// values assign hote hai variables ko.
// function are invoked/called

// GEC

// a:5
// greet:function

// LIFO ===> Last In , First Out


// function first() {
//     console.log("first");

//     second();
// }

// function second() {
//     console.log("second");

//     third();
// }

// function third() {
//     console.log("third");
// };

// first();

// function one() {
//     console.log("One");
//     two();
// }

// function two() {
//     console.log("two");
//     three();
// }
// function three() {
//     console.log("three");
// }

// one();



// step         Call Stack
// 1.           ====> Global
// 2.           ====> Global > one
// 3.           ====> Global > one > two
// 4.           ====> Global > one > two > three
// 5.           ====> Global > one > two
// 6.           ====> Global > one
// 7.           ====> Global



// function repeat() {
//     repeat();
// };


// repeat()

// var name = "Meer";

// function greet() {
//     console.log(name);
// };
// greet();

// Scope

// 1.Global Scope
// 2.Funtion Scope
// 3.Block Scope

// A.Global Scope

// let username = "Meer";

// function showName() {
//     console.log(username);
// };

// showName();
// console.log(username);


// 2. Function Scope

// function greet() {
//     let messasge = "Hello World!";
//     console.log(messasge);
// };

// greet();
// console.log(messasge);


//3. Block Scope

// if (true) {
//     // var age = 25;
//     // let age = 25;
//     const country = "Pakistan";

//     console.log(age);
//     console.log(country);
// }

// console.log(age);


// scope Chaining!

// var a = 10;

// function first() {
//     var b = 20;

//     function second() {
//         var c = 30;
//         console.log(a);
//         console.log(b);
//         console.log(c);

//     }
//     second()

// }

// first()





// var name = "Global";


// function outer() {
//     var name = "Outer";


//     function inner() {
//         // var name = "inner";

//         console.log(name);

//     }
//     inner()
// };

// outer()

// function calcAge(birthYear) {
//     let age = 2026 - birthYear;

//     function printAge() {
//         let output = `${name}, you are ${age} years old`;

//         console.log(output);

//     }
//     let name = "Meer";

//     printAge();

//     return age;
// };

// calcAge(2001)


// Hoisting

// hoisting javaScript ka behavior hai jisme declarations ko code
// execution se pehle unke respective scope mein register kiya jata hai.


// console.log(userName);

// var userName = "Meer";


// var userName;


// console.log(userName);


// userName = "Meer"


// dec      hoisted?        initial value       before dec access

// var         yes             undefined                undefined
// let         yes             uninitialized            ref error
// const       yes             uninitialized            ref error


// console.log(a);

// var a = 10;

// console.log(b);

// let b = 20;

// console.log(a);

// const a = 40;



// TDZ ====> Temporal Dead Zone




// // TDZ starts

// console.log(age);

// let age = 25;

// // TDZ ends


// console.log(this);

// let person = {
//     fisrtName: "Meer",
//     lastName: "Quais",

//     fullName: function () {
//         console.log(this.fisrtName + " " + this.lastName);

//     }
// };

// person.fullName();

// function greet() {
//     console.log(this);
// }

// greet();


let person = {
    name: "Meer",

    greet: () => {
        console.log(this);
    }
}

person.greet()
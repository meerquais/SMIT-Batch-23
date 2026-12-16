console.log("JavaScript Connected!");


// function greet() {
//     console.log("Hello World!");
// };
// greet();

// let greet = function () {
//     console.log("Hello World!");
// };
// greet()

// function greet() {
//     console.log("Hello World!");
// };

// let myFunction = greet;

// myFunction();


// function greet() {
//     console.log("Hello Class!");
// };


// function executeFunction(callback) {
//     callback();
// };

// executeFunction(greet)

// function outerFunction() {

//     function innerFunction() {
//         console.log("I am an inner function");
//     };

//     return innerFunction;
// };

// let result = outerFunction();

// result()

// function sayHello() {
//     console.log("Hello");
// };
// function sayBye() {
//     console.log("GoodBye");
// };


// let functions = [sayHello, sayBye];

// functions[0]()
// functions[1]()


// HOF ====> Higher-Order Functions


// function greet() {
//     console.log("Hello Students!");
// }

// function execute(callback) {
//     callback();
// };

// execute(greet)


// function multiplier() {

//     return function () {
//         console.log("I am returned from another function");
//     }
// };

// let result = multiplier();

// result()

// function add(a, b) {
//     return a + b;
// };

// console.log(add(20, 30));


// function greet() {
//     console.log("Hello Class!");
// }

// function process(callback) {
//     callback();
// };

// process(greet);


// function registerStudent() {
//     console.log("Student Registered!");
// }
// function showWelcomeMessage() {
//     console.log("Welcome to SMIT");
// };

// // registerStudent()
// showWelcomeMessage()

function registerStudent(callback) {
    console.log("Student Registered!");

    callback()
};

function showWelcomeMessage() {
    console.log("Welcome to SMIT");
};

function sendEmail() {
    console.log("Welcome Email Sent!");
};

function showDashboard() {
    console.log("Opening Student Dashboard!");
}


// registerStudent(showWelcomeMessage)
// registerStudent(sendEmail)
registerStudent(showDashboard)
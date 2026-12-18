console.log("JavaScript Connected!");


// named callback function

// function displayMessage() {
//     console.log("Hello");
// };

// function execute(cb) {
//     cb();
// };


// execute(displayMessage)


// Anonymous callback function

// function execute(cb) {
//     cb();
// };

// execute(function () {
//     console.log("Hello from Anonymous callback!");

// })

// arrow function as callback

// function execute(cb) {
//     cb();
// };

// execute(() => {
//     console.log("Hello from Arrow callback function");

// })


// function showStudents(name, marks) {
//     console.log("Student: ", name);
//     console.log("Marks: ", marks);
// };

// function processStudent(callback) {
//     let studentName = "Meer";
//     let studentMarks = 95;

//     callback(studentName, studentMarks);
// };

// processStudent(showStudents)


// function first() {
//     console.log("First");
// }

// function second(cb) {
//     console.log("Second");
//     cb();
//     console.log("Third");
// }

// second(first)


// let students = ["Ali", "Ayan", "hafeez", "minhaj"];
// // students.forEach(function (student) {
// //     console.log("Welcome " + student);

// // })

// students.forEach(function (student, index, originalArray) {
//     console.log("Name: ", student);
//     console.log("Index: ", index);
//     console.log("Array: ", originalArray);
// })




// console.log("Task 1");

// setTimeout(function () {
//     console.log("Task 2");

// }, 3000);

// console.log("Task 3");


// function registerStudent(name, cb) {

//     console.log(name + " has been registered");

//     let studentID = 101;

//     cb(studentID);
// };

// function showStudentDetails(id) {
//     console.log("Your Student ID is:", id);
// }

// registerStudent("Meer Quais", showStudentDetails)


// function getStudents(cb) {


//     fetch("https://jsonplaceholder.typicode.com/users")

//         .then(function (respone) {
//             return respone.json()
//         })
//         .then(function (data) {
//             cb(data);
//         })
//         .catch(function (error) {
//             console.log("Error:", error);

//         })
// };

// function displayStudents(students) {
//     students.forEach(function (student) {
//         console.log(student);
//     })
// };

// getStudents(displayStudents)

// call() , apply() , bind()


// let user = {
//     name: "Meer",

//     greet: function () {
//         console.log(this.name);// user.name
//     }
// };

// user.greet();


// let student = {
//     name: "Minhaj",
//     age: 25,

//     showDetails: function () {
//         console.log("Name: ", this.name);
//         console.log("Age: ", this.age);

//     }
// }

// student.showDetails()


// let user = {
//     name: "Meer",

//     greet: function () {
//         console.log(this.name);

//     }
// }

// let anotherFunction = user.greet;

// anotherFunction()


// call()


// functionName.call(thisValue , argument1 , argument2, ...)

// let user = {
//     name: "Meer"
// };

// function greet() {
//     console.log("Hello " + this.name);
// }


// greet.call(user);

let user = {
    name: "Meer"
};

function introduce(city, profession) {

    console.log("My Name is " + this.name);
    console.log("I live in " + city);
    console.log("I am a " + profession);
};

introduce.call(user, "Karachi", "Software Engineer");
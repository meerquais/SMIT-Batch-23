console.log("JavaScript Connected!");



// let students = ["Ali", "Ayan", "Meer", "Minhaj", "Hafeez"];

// students.forEach(function (student, index) {
//     console.log(student, index);

// })


// let numbers = [10, 20, 33, 44, 55, 66, 88, 99, 20];


// let doubledValue = numbers.map(function (item) {
//     return item * 2;
// });

// console.log(doubledValue);



// let marks = [35, 44, 77, 68, 99, 98, 80, 79];

// let passedStudents = marks.filter(function (mark) {
//     return mark >= 50;
// })

// console.log(passedStudents);



// let students = ["Ali", "Ayan", "Minhaj", "Meer", "Hafeez", "Meer"];

// let results = students.find(function (student) {
//     return student === "Meer";
// });

// console.log(results);



// let numbers = [10, 20, 30, 40, 50, 60];

// let result = numbers.find(function (number) {
//     return number > 20;
// })

// let result2 = numbers.filter(function (number) {
//     return number > 20;
// })

// console.log(result);
// console.log(result2);

// reduce() ===> array ke tamam elements ko procces karke ek single result mein convert karna.


//      array.reduce(function(accumulator , currentValue){
//      return accumulator + currentValue
//}, initialValue)


// let numbers = [10, 20, 30, 40];

// let total = numbers.reduce(function (accumulator, currentValue) {
//     return accumulator + currentValue;
// }, 0);

// console.log(total);

// let marks = [20, 30, 45, 80, 35];

// let result = marks.some(function (mark) {
//     return mark >= 50;
// });

// console.log(result);



// let marks = [60, 80, 70, 90, 200, 100];


// let result = marks.every(function (mark) {
//     return mark >= 50;
// });

// console.log(result);


// let fruits = ["Mango", "Apple", "Orange", "Banana"];

// let numbers = [40, 5, 44, 22, 2, 1, 3, 55, 88, 54, 23, 211];


// fruits.sort();
// numbers.sort(function (a, b) {
//     return a - b;
// })
// console.log(fruits);
// console.log(numbers);

let name = "Meer";
let age = 26;

function greet() {
    let message = "hello"
    console.log(message);
};
// console.log(age);
greet()
console.log(name);

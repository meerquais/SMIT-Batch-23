console.log("JavaScript Connected!");



// let fruits = ["Apple", "Mango", "Banana"];

// // console.log(fruits[0]);
// // console.log(fruits[1]);
// // console.log(fruits[2]);

// // .values()

// let iterator = fruits.values();

// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());

// for...of


// let fruits = ["Apple", "Mango", "Banana"];

// // for (let i = 0; i < fruits.length; i++) {
// //     console.log(fruits[i]);
// // }

// // for of loop

// for (let fruit of fruits) {
//     console.log(fruit);
// }

// for(let item/element of iterable){
//     // code
// }

// for ===> start loop
// let item/element ===> har iteration mein current element le aao.
// of ===> batata hai ke hum kis iterable sy value le rahe hai.
// iterable ===> array , sting ya koi dusra object hai.


// let students = ["Nofal", "Nawaz", "Ahmed", "Anas", "Mustafa"];

// for (let student of students) {
//     console.log(student);
// }

// let name = "Arsalan";

// for (let char of name) {
//     console.log(char);

// }


// let numbers = [10, 20, 30, 44, 55, 22, 33, 99, 44, 55, 78, 10];

// var total = 0;

// for (var number of numbers) {
//     total = total + number;
// }

// console.log(total);


// forEach()

// array.forEach(function(item){
//      code
//})

// let students = ["Nofal", "Nawaz", "Ahmed", "Anas", "Mustafa"];

// students.forEach(function (student) {
//     console.log(student);

// })

// students.forEach(function (student, index) {
//     console.log(student, index);

// })

// map()

// let newArr = array.map(function(item){
//      return item;
//})


// let numbers = [2, 4, 6, 8, 10];

// let doubleNumbers = numbers.map(function (number) {
//     return number * 2
// })

// console.log(doubleNumbers);


// filter()

// let newArr = Array.filter(function (item) {
//     return condition;
// })


// let marks = [35, 44, 80, 45, 90, 60, 99, 20, 88];

// let passedStudents = marks.filter(function (mark) {
//     return mark >= 50;
// });

// console.log(passedStudents);

// find()

let students = ["Ali", "Ahmed", "Minhaj", "Hafeez", "Ayan"];


let result = students.find(function (student) {
    return student === "Ahmed";
});

console.log(result);

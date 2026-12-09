console.log("JavaScript Connected!");



// let person = {
//     name: "Meer",
//     age: 26,
//     address: {
//         city: "Karachi",
//         country: "Pakistan"
//     }
// };

// let person2 = { ...person };

// person2.name = "Minhaj";

// console.log(person.name);
// console.log(person2.name);

// let original = {
//     name: "Meer",
//     age: 26
// };

// let copy = Object.assign({}, original);

// copy.name = "Ahmed";

// console.log(original.name);
// console.log(copy.name);



// let person1 = {
//     name: "Ayan",
//     age: 22,
//     address: {
//         city: "Karachi",
//         country: "Pakistan"
//     }
// };

// let person2 = structuredClone(person1);

// person2.address.city = "Lahore";

// console.log(person1.address.city);
// console.log(person2.address.city);


// feature               Shallow Copy               Deep Copy

// Outer Object           Independent               Independent
// Nested Object           reference shared         Independent copies
// memory usage            lower                    higher
// performance              faster                  can be slower
// examples                 spread operator         structuredClone() // JSON


// let students = ["Ali", "Ayan", "Meer", "Minhaj"];

// let firstStudent = students[0];
// let secondStudent = students[1];
// let thirdStudent = students[2];
// let forthStudent = students[3];

// console.log(firstStudent);
// console.log(secondStudent);
// console.log(thirdStudent);
// console.log(forthStudent);

// let students = ["Ali", "Ayan", "Meer", "Minhaj"];


// let [firstStudent, secondStudent, thirdStudent, forthStudent] = students;

// console.log(firstStudent);
// console.log(secondStudent);
// console.log(thirdStudent);
// console.log(forthStudent);


// let [variable1 , variable2 , variable3] = array;


// let student = {
//     name: "Minhaj",
//     age: 25,
//     city: "Karachi"
// };

// let name = student.name;
// let age = student.age;
// let city = student.city;

// console.log(name);
// console.log(age);
// console.log(city);

// let { name, age, city } = student;

// console.log(city);
// console.log(age);
// console.log(name);

// Rest Operator (...) 


// ...  <-----------


// let students = ["Anas", "Mavia", "Urwah", "Saad", "Nofal", "Arsalan"];


// let [firstStudent, ...otherStudents] = students;

// console.log(firstStudent);
// console.log(otherStudents);


// let numbers = [10, 20, 30, 40, 50];

// let [first, ...remaining] = numbers;

// console.log(first);
// console.log(remaining);


// function add(a, b, c) {
//     return a + b + c
// };

// console.log(add(10, 20, 30));

function add(...numbers) {
    // console.log(numbers);
    let total = numbers.reduce(function (sum, num) {
        return sum + num
    }, 0);

    return total;
};

console.log(add(10, 20));
console.log(add(10, 20, 30));
console.log(add(10, 20, 30, 40));
console.log(add(10, 20, 30, 40, 50));

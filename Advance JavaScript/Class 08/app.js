console.log("JavaScript Connected!");

// Set

// [10 , 20 , 10 , 30 , 20]  ===> [10,20,30]

// Map

// "name"
// "Meer"

// "age"
// 26

// "city"
// "Karachi"


// Set

// let numbers = [10, 50, 20, 40, 30, 10, 20, 40];

// let mySet = new Set(numbers);

// console.log(mySet);


// let mySet = new Set();

// mySet.add(10);
// mySet.add(20);
// mySet.add(30);
// mySet.add(40);

// console.log(mySet);


// add() ===> new value add karna
// delete() ==> specific value remove karta
// has() ===> check karta hai value exist karti hai ya nahi
// clear() ==> saari values remover kardo
// size   ===> total unique valeus batao
// values() ==> values ka iterator return karta hai
// keys() ===> keys ka iterator return karta hai
// entries() === > [key,value] paris ka iterator return karta hai


// add()

// let fruits = new Set();

// fruits.add("Apple");
// fruits.add("Mango");
// fruits.add("Banana");

// console.log(fruits);

// fruits.add("Orange")
// fruits.add("Grapes")

// console.log(fruits);

// fruits.add("Apple").add("Mango").add("Banana").add("Watermelon");

// console.log(fruits);



// delete

// let fruits = new Set(["Apple", "Mango", "Banana"]);

// console.log(fruits.delete("Mango"));
// console.log(fruits.delete("Mangooooo"));


// console.log(fruits);


// has


// let students = new Set(["Ayan", "Minhaj", "Meer"]);

// console.log(students.has("Ali"));
// console.log(students.has("Meer"));
// console.log(students.has("Minhaj"));


// let registeredStudents = new Set(["Meer", "Ayan", "Ali"]);


// let newStudent = "Ali";

// if (registeredStudents.has(newStudent)) {
//     console.log("Student Already Exists");;

// } else {
//     registeredStudents.add(newStudent);
//     console.log("Registration Successful");
// }

// size


// let numbers = new Set([10, 20, 30, 10, 20, 40]);

// console.log(numbers.size);


// clear

// let numbers = new Set([10, 20, 30, 40, 50]);

// console.log(numbers.size);

// numbers.clear();

// console.log(numbers.size);


// let students = new Set([
//     "Ali",
//     "Ahmed",
//     "Minhaj",
//     "Meer"
// ]);


// for (let student of students) {
//     console.log(student);

// }

// students.forEach(function(value,key,set) {
//     console.log(student);

// })


// let numbers = new Set([10, 20, 30, 40]);

// // console.log(numbers);


// // let numbersArray = Array.from(numbers);
// let numbersArray = [...numbers];

// console.log(numbersArray);

// Map


// let user = new Map();

// user.set("name", "Meer");
// user.set("age", 26);
// user.set("city", "Karachi");

// console.log(user);

// let myMap = new Map();

// console.log(myMap);

// myMap.set(key,value);


// let user = new Map();

// user.set("Name", "Meer");
// user.set("age", 26);
// user.set("Profession", "SE");
// console.log(user);

// user.set("Name", "Minhaj");



// console.log(user);


// get()

// let user = new Map();


// user.set("Name", "Meer");
// user.set("age", 26);
// user.set("Profession", "SE");


// console.log(user.get("Name"));
// console.log(user.get("age"));
// console.log(user.get("Profession"));
// console.log(user.get("City"));



// let myMap = new Map()

// myMap.set("name", "Meer");
// myMap.set(100, "Product ID");
// myMap.set(true, "Active");
// myMap.set(null, "Empty Value");

// console.log(myMap);


// function greet(name) {
//     console.log("Hello " + name);
// };

// greet("Meer");
// greet();

// function functionName(parameter = defaultValue){
//     // code
// }
// functionName()



// function greet(name = "Guest") {
//     console.log("Hello " + name);
// };

// greet()
// greet("Meer")


// function greet(name = "Guest") {
//     console.log("Hello " + name);
// };

// greet()
// greet(undefined)
// greet(null)
// greet("")
// greet(0)
// greet(false)

// function createUser(name = "Guest", age = 18, city = "Karachi") {
//     console.log(name);
//     console.log(age);
//     console.log(city);
// };

// createUser()


// function calculatePrice(price, tax = price * 0.10) {
//     console.log("Price: ", price);
//     console.log("Tax: ", tax);
//     console.log("Total: ", price + tax);
// }

// calculatePrice(1000);
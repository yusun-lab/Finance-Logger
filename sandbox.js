// explicit types
var chracter;
var age;
var isLoggedIn;
// age = 'luigi'; // This will cause a type error because 'age' is expected to be a number
age = 30; // Correct assignment - Правильное назначение
// arrays
var ninjas;
// ninjas = [10, 20, 30]; // This will cause a type error because 'ninjas' is expected to be an array of strings
ninjas = ['10, 20, 30'];
ninjas = ['luigi', 'mario', 'yoshi'];
var fooballers = [];
fooballers = ['Zidane', 'ronaldo', 'neymar'];
// let singers: string[];
// singers.push('Michael'); // This will cause a type error because 'singers' is not initialized
var singers = [];
singers.push('Michael'); // This is correct because 'singers' is initialized as an empty array
// union types
var mixed = [];
mixed.push('hello');
mixed.push(20);
mixed.push(false);
console.log(mixed); // Output: ['hello', 20, false]
var uid;
uid = '123';
uid = 123;
// uid = true; // This will cause a type error because 'uid' can only be a string or number
//objects
var ninjaOne;
ninjaOne = { name: 'yoshi', age: 30 };
// ninjaOne = 'yoshi'; // This will cause a type error because 'ninjaOne' is expected to be an object
ninjaOne = []; // This is valid because an empty array is also considered an object in TypeScript
var ninjaTwo;
ninjaTwo = {
    name: 'mario',
    age: 20,
    beltColor: 'black'
    // skills: ['karate', 'judo'] // This will cause a type error because 'skills' is not defined in the type
};

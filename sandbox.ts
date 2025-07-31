// explicit types
let chracter: string;
let age: number;
let isLoggedIn: boolean;
// age = 'luigi'; // This will cause a type error because 'age' is expected to be a number
age = 30; // Correct assignment - Правильное назначение

// arrays
let ninjas: string[];
// ninjas = [10, 20, 30]; // This will cause a type error because 'ninjas' is expected to be an array of strings
ninjas = ['10, 20, 30'];
ninjas = ['luigi', 'mario', 'yoshi']; 

let fooballers: string[] = [];
fooballers = ['Zidane', 'ronaldo', 'neymar'];

// let singers: string[];
// singers.push('Michael'); // This will cause a type error because 'singers' is not initialized
let singers: string[] = [];
singers.push('Michael'); // This is correct because 'singers' is initialized as an empty array

// union types
let mixed: (string | number | boolean)[] = [];
mixed.push('hello');
mixed.push(20);
mixed.push(false);
console.log(mixed); // Output: ['hello', 20, false]

let uid: string | number;
uid = '123';
uid = 123;
// uid = true; // This will cause a type error because 'uid' can only be a string or number

//objects
let ninjaOne: object;
ninjaOne = { name: 'yoshi', age: 30 }; 
// ninjaOne = 'yoshi'; // This will cause a type error because 'ninjaOne' is expected to be an object
ninjaOne = []; // This is valid because an empty array is also considered an object in TypeScript

let ninjaTwo: {
  name: string,
  age: number,
  beltColor: string
}

ninjaTwo = {
  name: 'mario',
  age: 20,
  beltColor: 'black'
  // skills: ['karate', 'judo'] // This will cause a type error because 'skills' is not defined in the type
};
// 10. Function Signatures
// Function signatures define the types of parameters and return values for functions.

let greet: Function;

// () => void

// example 1
let greet1: (a: string, b: string) => void;
greet1 = (name: string, greeting: string) => {
  console.log(`${name} says ${greeting}`);
};
// greet1 = (name: string, greeting: number) => {
//   console.log(`${name} says ${greeting}`);
// }; // This will cause an error because the second parameter is not a string

// example 2
let calc: (a: number, b: number, c: string) => number;
calc = (numOne: number, num2: number, action: string) => {
  if (action === 'add') {
    return numOne + num2;
  } else {
    return numOne - num2;
  }
}
// let calc2: (x: number, y: number, c: string) => number;
// calc2 = (numOne: boolean, num2: string, action: string) => {
//   if (action === 'add') {
//     return numOne + num2;
//   } else {
//     return numOne - num2;
//   }
// }

// example 3
let logDetails: (obj: { name: string, age: number,}) => void;

type person = { name: string, age: number };

logDetails = (ninja: person) => {
  console.log(`${ninja.name} is ${ninja.age} years old`);
}
// let logDetails1: (obj: { name: string, age: number,}) => void;
// logDetails = (ninja: { name: string, age: boolean}) => {
//   console.log(`${ninja.name} is ${ninja.age} years old`);
// } // This will cause an error because age is not a number
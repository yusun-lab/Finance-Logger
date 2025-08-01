let greet: Function;

// greet = 'Hello, World!';

greet = () => {
  console.log("Hello, World!");
} 
greet(); // Output: Hello, World!

const add = (a: number, b: number) => {
  console.log(a + b);
}
add(5, 10); // Output: 15
// add(5, '10'); // Output: 510. Error: Argument of type 'string' is not assignable to parameter of type 'number'.

const add2 = (a: number, b: number, c?: number | string) => {
  console.log(a + b);
  console.log(c); // Output: undefined if c is not provided  
}
add2(5, 10);

const add3 = (a: number, b: number, c: number | string = 10) => {
  console.log(a + b);
  console.log(c); // Output: 10 if c is not provided
}
add3(5, 10); // Output: 15 and 10
add3(5, 10, 20); // Output: 15 and 20
add3(5, 10, '20'); // Output: 15 and '20'

const minus = (a: number, b: number) => {
  return a - b;
}
let result = minus(10, 3); // result is of type number
console.log(result); // Output: 7
// result = 'something else'; // Error: Type 'string' is not assignable to type 'number'.
const minus2 = (a: number, b: number): number => {
  return a - b;
}
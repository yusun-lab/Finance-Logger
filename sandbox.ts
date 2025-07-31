let age: any = 25;

age = true;
console.log(age); // true
age = 'Hello, world!';
console.log(age); // Hello, world!
age = { name: 'Luigi' }
console.log(age); // { name: 'Luigi' }

let mixed: any[] = [];

mixed.push(10);
mixed.push('Mario');
mixed.push(false);
console.log(mixed); // [10, 'Mario', false]

let ninja: { name: any, age: any };

ninja = { name: 'Yoshi', age: 30 };
console.log(ninja); // { name: 'Yoshi', age: 30 }

ninja = { name: 30, age: 'Yoshi' };
console.log(ninja); // { name: 30, age: 'Yoshi' }
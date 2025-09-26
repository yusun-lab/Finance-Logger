// 15. Interfaces
// interfaces are used to define the structure of an object
// they are not compiled to javascript
// they are used for type checking

interface IsPerson {
  name: string;
  age: number;
  speak(a: string): void;
  spend(a: number): number;
}

const me: IsPerson = {
  name: "shaun",
  age: 30,
  speak(text: string): void {
    console.log(text);
  },
  spend(amount: number): number {
    console.log("I spent", amount);
    return amount;
  },
  // skills: ["html", "css", "js"] // Error: Object literal may only specify known properties, and 'skills' does not exist in type 'IsPerson'
};

// let smoeone: IsPerson;

const greetPerson = (person: IsPerson) => {
  console.log("hello", person.name);
};

// greetPerson({ name: "shaun" }); // Error: Property 'age' is missing in type '{ name: string; }' but required in type 'IsPerson'

greetPerson(me); // works

console.log(me);

import { Invoice } from "./Classes/Invoice.js";

const invOne = new Invoice("Mario", "work on the mario website", 300);
const invTwo = new Invoice("Luigi", "work on the luigi website", 200);

let invoices: Invoice[] = [];
invoices.push(invOne);
invoices.push(invTwo);

invoices.forEach((inv) => {
  console.log(inv.client, inv.amount, inv.format());
});

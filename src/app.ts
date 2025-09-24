// 14. Modules
import { Invoice } from "./Classes/Invoice.js";

const invOne = new Invoice("Mario", "work on the mario website", 300);
const invTwo = new Invoice("Luigi", "work on the luigi website", 200);

let invoices: Invoice[] = [];
invoices.push(invOne);
invoices.push(invTwo);

invoices.forEach((inv) => {
  console.log(inv.client, inv.amount, inv.format());
});

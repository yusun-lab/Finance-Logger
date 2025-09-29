// 20. Tuples - кортежи - 元组
import { Invoice } from "./Classes/Invoice.js";
import { Payment } from "./Classes/Payment.js";
import { ListTemplate } from "./Classes/ListTemplate.js";
const form = document.querySelector(".new-item-form");
// inputs
const type = document.querySelector("#type");
const tofrom = document.querySelector("#tofrom");
const details = document.querySelector("#details");
const amount = document.querySelector("#amount");
// list template instance
const ul = document.querySelector("ul");
const list = new ListTemplate(ul);
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let values;
    values = [tofrom.value, details.value, amount.valueAsNumber];
    let doc;
    if (type.value === "invoice") {
        doc = new Invoice(...values);
    }
    else {
        doc = new Payment(...values);
    }
    list.render(doc, type.value, "end");
});
// tuples
let arr = ["ryu", 25, true];
arr[0] = false;
arr[1] = "yoshi";
arr = [30, false, "yoshi"];
let tup = ["ryu", 25, true];
tup[0] = "ken";
tup[1] = 30;
// tup[1] = false; // error
// tup = [false, 'ken', 30]
// let student: [string, number];
// student = ["chun-li", 223423];
// // student = [223423, 'chun-li'] // error

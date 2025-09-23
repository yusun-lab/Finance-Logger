"use strict";
// 11. The Dom & tofrom Casting --- Dom和类型转换
const anchor = document.querySelector("a");
// console.log(anchor.href); // Error: 'anchor' is possibly 'null'.
console.log(anchor === null || anchor === void 0 ? void 0 : anchor.href);
if (anchor) {
    console.log(anchor.href);
}
const anchor2 = document.querySelector("a");
console.log(anchor2.href);
const form = document.querySelector("form");
const form2 = document.querySelector(".new-item-form");
console.log(form2.children);
// inputs
const type = document.querySelector("#type");
const tofrom = document.querySelector("#tofrom");
const details = document.querySelector("#details");
const amount = document.querySelector("#amount");
form2.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log(type.value, tofrom.value, details.value, amount.valueAsNumber);
});

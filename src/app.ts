// 11. The Dom & tofrom Casting --- Dom和类型转换

const anchor = document.querySelector("a");

// console.log(anchor.href); // Error: 'anchor' is possibly 'null'.
console.log(anchor?.href);

if (anchor) {
  console.log(anchor.href);
}

const anchor2 = document.querySelector("a")!;
console.log(anchor2.href);

const form = document.querySelector("form")!;
const form2 = document.querySelector(".new-item-form") as HTMLFormElement;
console.log(form2.children);

// inputs
const type = document.querySelector("#type") as HTMLSelectElement;
const tofrom = document.querySelector("#tofrom") as HTMLInputElement;
const details = document.querySelector("#details") as HTMLInputElement;
const amount = document.querySelector("#amount") as HTMLInputElement;

form2.addEventListener("submit", (e: Event) => {
  e.preventDefault();

  console.log(type.value, tofrom.value, details.value, amount.valueAsNumber);
});

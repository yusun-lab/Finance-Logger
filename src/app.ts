// 13. Public, Private & Readonly Modifyers

class Invoice {
  readonly client: string;
  private details: string;
  public amount: number;

  constructor(c: string, d: string, a: number) {
    this.client = c;
    this.details = d;
    this.amount = a;
  }

  format() {
    // this.client = "Something else";
    // //Cannot assign to 'client' because it is a read-only property.
    return `${this.client} owes £${this.amount} for ${this.details}`;
  }
}

const invOne = new Invoice("Mario", "work on the mario website", 300);
const invTwo = new Invoice("Luigi", "work on the luigi website", 200);

// console.log(invOne, invTwo);

let invoices: Invoice[] = [];
invoices.push(invOne);
invoices.push(invTwo);

// invOne.client = "Yoshi";
// invTwo.amount = 500;

// console.log(invoices);

invoices.forEach((inv) => {
  // inv.client = 'someone else'; //Cannot assign to 'client' because it is a read-only property.
  console.log(
    inv.client,
    // inv.details, //Property 'details' is private and only accessible within class 'Invoice'.
    inv.amount,
    inv.format()
  );
});

class Invoice1 {
  constructor(
    readonly client: string,
    private details: string,
    public amount: number
  ) {}

  format() {
    return `${this.client} owes £${this.amount} for ${this.details}`;
  }
}

const invThree = new Invoice1("Peach", "work on the peach website", 400);
const invFour = new Invoice1("Toad", "work on the toad website", 100);

let invoices1: Invoice1[] = [];
invoices1.push(invThree);
invoices1.push(invFour);

invoices1.forEach((inv) => {
  console.log(inv.client, inv.amount, inv.format());
});

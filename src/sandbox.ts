type StringOrNum = string | number;
type objWithName = { name: string, uid: StringOrNum };

const logDetails = (uid: StringOrNum, item: string) => {
  console.log(`${item} has a uid of ${uid}`);
}
logDetails(123, 'Mario'); // log output: Mario has a uid of 123

const greet =  (user: objWithName) => {
  console.log(`Hello ${user.name}, your uid is ${user.uid}`);
};
greet({ name: 'Luigi', uid: 567 }); // log output: Hello Luigi, your uid is 567

const greetAgain =  (user: objWithName) => {
  console.log(`Hello ${user.name}, your uid is ${user.uid}`);
};
greetAgain({ name: 'Yoshi', uid: 789 }); // log output: Hello Yoshi, your uid is 789
//Variables About Myself. Const for fixed value, let for flexible values (that may change)
const myName = "Roland";
let myAge = 26;

//Variable of each type and check which type
const favFood = "Fried Rice";
let timeToPrepare = 2;
let isItSweet = true;

console.log(typeof favFood);  //this is a string
console.log(typeof timeToPrepare);  //this is a number
console.log(typeof isItSweet);  //this is a boolean

//Join text and variable using a template literal
const welcome = `Hello, I'm ${myName}. I'm ${myAge} years old, and there is a rumor that my favorite food is ${favFood}, which is ${isItSweet}.`;
console.log(welcome);

//Arithmetic Operations
const currentYear = 2026;
const estimatedBirthYear = currentYear - myAge;
const nextYearAge = myAge + 1;
const doubledAge = myAge * 2;
const halfAge = myAge / 2;
const ageModTen = myAge % 10;

console.log(estimatedBirthYear);
console.log(nextYearAge);
console.log(doubledAge);
console.log(halfAge);
console.log(ageModTen);

//SAY HELLO
function hello(){
    console.log("Hello!!!");
}

hello();

//GREET ME AND MY FRIEND
function greet(name){
    console.log(`Greetings there, ${name}!!!`);
}

greet("Roland");
greet("Surprise");


//ADD TWO NUMBERS
function add(a, b){
    return a + b;
}

const sum = add(5, 5);
console.log(sum)

add();

//DISCOUNT CALCULATOR
function calculateDiscount (price, percent){
    const discount = (price * percent) / 100;
    return price - discount;
}

const discountedPrice = calculateDiscount(500, 10);
console.log(discountedPrice);

//isAdult(age) returning true/false
function isAdult(age){
    return age >= 18;
}

var userAge = Number(prompt("Are you Legal? Enter your age"));

if (isAdult(userAge)){
    console.log("True - You are Legal.");
}
else{
    console.log("False - You are not Legal");
}

//Rewrite one function as an arrow function i.e Function on Line 18
const addArrow = (a, b) => a + b;
console.log(addArrow(3, 9));


//Default parameter value
function greetDefault(name = "friend") {
    console.log(`Greetings there, ${name}!!!`);
}
greetDefault();

//Intentional Function & Variable Error
function theSecret() {
    const secret = 42;
    return secret;
}

theSecret();

console.log(secret);

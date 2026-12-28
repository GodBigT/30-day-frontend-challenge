//ARRAYS OF 5 HOOBIES
var hobbies = ["Reading", "Travelling", "Gaming", "Trading", "Driving"];
console.log(hobbies[0] + " " + hobbies.length);
hobbies.push("Running"); //ADDING "RUNNING" TO HOBBIES
console.log(hobbies);
hobbies.pop(); //REMOVING THE LAST ITEM IN HOBBIES
console.log(hobbies);
hobbies[4] = "Going Out";  //REPLACING ITEM 4 IN HOBBIES

//FOR LOOP THAT PRINTS 1 to 10
for (i=1; i<=10; i++){
console.log("i is " + i);
}

//MULTIPLIER
const number = Number(prompt("Enter a number"));

for (let i = 1; i<=15; i++){
    console.log(`${number} * ${i} = ${number * i}`);
}

//FOR OF LOOP TO PRINT MY HOBBIES
for (const hobby of hobbies){
console.log(hobby);
}

//WHILE LOOP FOR COUNTDOWN
let count = 5;
while (count >= 1) {
    console.log(count);
    count--;
}
console.log("Go!")

//LOOP THROUGH AN ARRAY OF NUMBERS AND ADD THEM TOGETHER
const numbers = [1, 3, 5, 7, 9, 11, 13, 15];
let total = 0;
for (const num of numbers){
    total += num;
}
console.log(total);
//let x = 5;
//let y = 10;
//let z = 15;
//let a = "15"
//console.log( x == 5 && y > 5 && z > 20 );
//console.log ( a !== z );

//VOTING CHECKER

const yourAge = Number(prompt("Enter your age"));

const voting_age = 18;

if (yourAge >= voting_age) {
    console.log ("You can vote.");
}
else {
    console.log ("You are not qualified to vote");
}

//GRADE SYSTEM

const your_score = Number(prompt("Enter your score"));
const pass_mark = 70;

if (your_score >= pass_mark && your_score <= 100) {
    console.log ("Excellent - A");
}

else if (your_score < 70 && your_score >= 60) {
    console.log ("Very Good - B");
}

else if (your_score < 60 && your_score >= 50) {
    console.log ("Good - C");
}

else if (your_score < 50 && your_score >= 40) {
    console.log ("Pass - D");
}

else if (your_score < 40 && your_score >= 0) {
    console.log ("Fail - F");
}



else {
    console.log ("Invalid Score");
}

//Login Check with &&
const username = prompt("Enter username");
const password = prompt("Enter password");

if (username === "Roland" || username === "roland" && password === "12345") {
    console.log("Login Successful");
}

else {
    console.log("Invalid Logins")
}

//C
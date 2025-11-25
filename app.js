///.....if...else and else if statements.....///
//.....Chapter--12......//

let ageString = prompt("Please enter your age:");

let age = parseInt(ageString);


if (isNaN(age)) {
  alert("Invalid input. Please enter a number for your age.");
} else {
  if (age < 13) {
    alert("You are a child.");
  } else if (age >= 13 && age < 18) {
    alert("You are a mature.");
  } else if (age >= 18 && age < 65) {
    alert("You are an adult.");
  } else if (age >= 65) {
    alert("You are a old man.");
  }
}


///..... Testing sets of conditions .....///
//.....Chapter--13.....//

var name = prompt("Enter Your Name !");
console.log("Your name is =", name);


//even or odd number//

var number = prompt("Odd or  Even Number");
var num;

if (number % 2 === 0) {
  num = "odd";
} else {
  num = "even";
  console.log("Odd or even number =", num);
}


//.. colors ..//

var mode = prompt("color which like");
var color;

if (mode === "dark") {
  color = "black";
} else if (mode === "blue") {
  color = "blue";
} else if (mode === "pink") {
  color = "pink";



} else if (mode === "pink") {
  color = "pink";
}
console.log("Which is Favourite Color ? =", color);

//.....your present position.....//

var score = prompt("How old are you ?");


if (score >= 1 && score <= 3) {
  age = "baby";
} else if (score >= 3 && score <= 8) {
  age = "Child";
} else if (score >= 8 && score <= 15) {
  age = "Machuore";
} else if (score >= 15 && score <= 35) {
  age = "Adult";
} else if (score >= 35 && score <= 60) {
  age = "man";
} else if (score >= 50 && score <= 100) {
  age = "old";
}
console.log("Your age is =", age);

//  ....Achievment the grade. Marksheet....//

var score = prompt("Enter your marks %=");
var grade;

if (score >= 90 && score <= 100) {
  grade = "A1";
} else if (score >= 70 && score <= 89) {
  grade = "A";
} else if (score >= 60 && score <= 69) {
  grade = "B";
} else if (score >= 50 && score <= 59) {
  grade = "C";
} else if (score >= 40 && score <= 49) {
  grade = "D";
} else if (score >= 33 && score <= 39) {
  grade = "F";
} else if (score >= 0 && score <= 32) {
  grade = "Fail";
}
console.log("Your Grade is =", grade);

// Q1
// var age = + prompt("Enter your age: ");

// if (age > 18) {
//     alert("You are eligible.");
// }
// else {
//     alert("You are not eligible.");
// }



// Q2
var fullName = "Muhammad hasan ashraf";
var UpparCaseName = fullName.toUpperCase();
console.log("Uppercase Name:",UpparCaseName);

var totalcharacters = fullName.length;
console.log("Total characters:", totalcharacters);

var hasHasan = fullName.includes("hasan");   
console.log("contains 'hasan' :", hasHasan);   


// Q3
let number = -4; 

if (number === 0) {
  console.log("Zero");
} else {
  
  if (number > 0) {
    console.log("Number positive hai");
  } else {
    console.log("Number negative hai");
  }

  
  if (number % 2 === 0) {
    console.log("Number even hai");
  } else {
    console.log("Number odd hai");
  }
}


// Q4
for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {
      continue; 
    }
    console.log(i); 
  }
  
// Q5

let students = ["Ali", "Ahmed", "Sara", "Usman"];

students.push("Wahaj");

students.shift();

console.log("Total Length:", students.length);

console.log("Updated Array:", students);

// Q6
function calculateGrade(marks) {
    if (marks < 0 || marks > 100) {
      return "Invalid Marks";
    } else if (marks >= 80) {
      return "A Grade";
    } else if (marks >= 70) {
      return "B Grade";
    } else if (marks >= 60) {
      return "C Grade";
    } else if (marks >= 50) {
      return "D Grade";
    } else {
      return "Fail";
    }
  } 
  console.log("Marks 85:", calculateGrade(85));
  console.log("Marks 74:", calculateGrade(74)); 
  console.log("Marks 65:", calculateGrade(65)); 
  console.log("Marks 52:", calculateGrade(52)); 
  console.log("Marks 40:", calculateGrade(40)); 
  

//   Q7


var arr1 = [10, 25, 30, 45, 50, 65, 70];
var sum = 0;

for (var i = 0; i < arr1.length; i++) {
  if(arr1[i] > 30) {
    console.log (arr1[i]);
  };
  sum += arr1[i];
}


// Q8

let word = "javascript";
let vowelCount = 0;

for (let i = 0; i < word.length; i++) {
  let char = word[i];
  
  console.log(char);
  
  if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
    vowelCount++;
  }
}
console.log("Total vowels:", vowelCount);

// Q9

const numbers =;


let largest = numbers[0];
let smallest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
  if (numbers[i] < smallest) {
    smallest = numbers[i];
  }
}

console.log("Largest Number:", largest);   
console.log("Smallest Number:", smallest);
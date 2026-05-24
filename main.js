// Use the readline-sync node module to ask users questions and collect their
//responses.
// Prompt the user for their name and greet them.
// Use readline-sync.question() to ask the user 5 questions that test their
// knowledge of Values, Data Types, and Operations.
// At least one of your questions should prompt the user for a number.
// Store the user’s answers in variables.
// Print the value of those answers back to the user.


const readline = require ('readline-sync');
let name = readline.question('What is your name? ');
console.log("Hello," + name + "!");
let uppercaseCommand = readline.question(['what is the command to make a string uppercase? ']);
process.stdout.write('\u001b[1A\u001b[2K');
let lowercaseCommand = readline.question(['what is the command to make a string lowercase? ']);
process.stdout.write('\u001b[1A\u001b[2K');
let numberCommand = readline.question(['what is the command to convert a string to a number? ']);
process.stdout.write('\u001b[1A\u001b[2K');
let stringCommand = readline.question(['what is the command to convert a number to a string? ']);
process.stdout.write('\u001b[1A\u001b[2K');
let booleanCommand = readline.question(['How many values are considered "falsy" in JavaScript? ']);
process.stdout.write('\u001b[1A\u001b[2K');
console.log("Your answers were: " + uppercaseCommand + ", " + lowercaseCommand + ", " + numberCommand + ", " + stringCommand + ", " + booleanCommand);
console.log("The correct answers are: " + "toUpperCase(), toLowerCase(), Number(), String(), and 6.");

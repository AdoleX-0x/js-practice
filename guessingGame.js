const secretNumber = Math.floor(Math.random() * 100) + 1;
const guess = 80;
console.log(`The Secret Number is ${secretNumber}, and your guess is ${guess}`);
if (guess < secretNumber) {
    console.log("Too low");
} else if (guess === secretNumber) {
    console.log ("Correct");
} else {
    console.log ("Too high");
}
const secretNumber = 7;
const guess = 9;
if (guess < secretNumber) {
    console.log("Too low");
} else if (guess === secretNumber) {
    console.log ("Correct");
} else {
    console.log("Too high");
}
let makes a box whose contents you can replace later
const makes a box whose contents are fixed
typeof and variable name inside console.log tells me what ttype of the value stored in the variable right now
When you use a + sign between a number and a number as a string, JS joins the numbers together, but using a minus, JS converts it to a number and then do the maths. This is known as Type coercion. Also *, / does same thing as -.
typeof null returns null and datatype as object and this wasnt changed because it would break many old websites. Undefined datatype is saying that this variable exist but nothing is assigned to it yet. Also, the null is the programmer saying the variable was kept empty on purpose
On chrome, you can easily tell which line of code every script is on but on the terminal you cant.
given two numbers, x and y. x%y divides x by y and gives the remainder as the answer. If they divide equally it returns 0. with %2, even number always gives 0 and odd gives 1. so x % 2 === 0, means that x is even
operator == converts datatype to the same in comparison. so "5" == 5 would return true, but === doesnt, it checks if they are equal and match.
+= and -= makes a variable adds itself and subtract itself from the provided value and then updates itself. ++ adds one to the variable.
you always use ++ when its on a line itself and x + 1 inside a sentence.
.tofixed changed the number in the variable to string, so always do all your calculations first before using .tofixed to round up numbers. Javascript doesnt have float, it treats all as numbers. 

Math.random() helps to give random numbers and then Math.floor helps in making the number whole
using if, else if and else. the structure is if, the condition and the output.
When using < ,=, >, we always use one line for each, no overlap, javascript reads one line after another and never gives the second condition a chance if they are under same condition
function allows to write set of steps once and reuse them. It takes an input an applies the steps to the input and an answer comes out. The return is what sends the answer out. In scenerios where you dont need an answer back, you do not add return.

showTask notes
• const item = document.createElement("li") takes out a blank sticky note.
• item.textContent = task writes the task I give it on that note.
• list.appendChild(item) sticks the note onto my list on the page.
• I call it after the function with showTask("..."), and each call makes a new note.

Order matters
• const list is best at the top. It still works below the function if it comes before the calls.
• If it's below the calls, it crashes, and an error stops everything after it.

Click events
• Add the button in index.html with an ID so it shows on the page.
• In script.js, grab it with getElementById and save it in a variable with a clear name, like button.
• button.addEventListener("click", function () { ... }) tells the button to listen for a click.
• On each click, it runs everything inside the curly brackets, top to bottom: add tasks, change the title, change the button text.
• Refreshing the page resets it, because those changes aren't saved.
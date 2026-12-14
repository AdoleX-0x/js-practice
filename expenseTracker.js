const budget = 20000;
const food = 8500;
const transport = 4000;
const data = 3333;
const totalSpent = food + transport + data;
const amountLeft = budget - totalSpent;
const percentageOfBudgetSpent = (totalSpent/budget) * 100;
console.log(`${totalSpent} spent, ${amountLeft} left, ${percentageOfBudgetSpent.toFixed(2)}% used`);
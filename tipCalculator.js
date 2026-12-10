const bill = 10000;
const tip = 10;
const tipDecimal = tip / 100;
const numberPeople = 3;
const tipTotal = bill * tipDecimal;
const totalBill = bill + tipTotal;
const amountShared = totalBill / numberPeople;
console.log(`Tip in %: ${tip}`)
console.log(`Total Amount of tip: ${tipTotal}`)
console.log(`Total Bill: ${totalBill}`)
console.log(`Amound Shared: ${amountShared.toFixed(2)}`)


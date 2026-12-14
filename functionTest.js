const tipPercent = 15;
function calculateTip(bill) {
  return bill * (tipPercent/100);
}
console.log(calculateTip(5000));
console.log(calculateTip(10000));
console.log(calculateTip(800));

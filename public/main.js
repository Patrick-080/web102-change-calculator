const button = document.getElementById('calculate-change');
const dollarsOutput = document.getElementById('dollars-output');
const changeDueOutput = document.getElementById('change-due');
const quartersOutput = document.getElementById('quarters-output');
const dimesOutput = document.getElementById('dimes-output');
const nickelsOutput = document.getElementById('nickels-output');
const penniesOutput = document.getElementById('pennies-output');
const amountDueInput = document.getElementById('amount-due');
const amountReceivedInput = document.getElementById('amount-received');

button.addEventListener('click', () => {
  const amountDue = Number(amountDueInput.value);
  const amountReceived = Number(amountReceivedInput.value);
  const changeDue = amountReceived - amountDue;
  const changeDueCents = Math.round(changeDue * 100);
  const dollars = Math.floor(changeDueCents / 100);
  const remainderAfterDollars = changeDueCents % 100;
  const quarters = Math.floor(remainderAfterDollars / 25);
  const remainderAfterQuarters = remainderAfterDollars % 25;
  const dimes = Math.floor(remainderAfterQuarters / 10);
  const remainderAfterDimes = remainderAfterQuarters % 10;
  const nickels = Math.floor(remainderAfterDimes / 5);
  const remainderAfterNickels = remainderAfterDimes % 5;
  const pennies = remainderAfterNickels;

  changeDueOutput.textContent = changeDue.toFixed(2);
  dollarsOutput.textContent = dollars;
  quartersOutput.textContent = quarters;
  dimesOutput.textContent = dimes;
  nickelsOutput.textContent = nickels;
  penniesOutput.textContent = pennies;
});

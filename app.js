let display = document.getElementById("display");

let firstNumber = null;
let secondNumber = null;
let operator = null;

function setNumber(num) {
  display.value += num;
}

function setOp(op) {
  if (display.value === "") return;

  firstNumber = parseFloat(display.value);
  operator = op;
  display.value = "";
}

function calculate() {
  secondNumber = parseFloat(display.value);

  if (firstNumber === null || secondNumber === null) return;

  let result = 0;

  if (operator === "+") {
    result = firstNumber + secondNumber;
  } 
  else if (operator === "-") {
    result = firstNumber - secondNumber;
  } 
  else if (operator === "*") {
    result = firstNumber * secondNumber;
  } 
  else if (operator === "/") {
    result = secondNumber === 0 ? "Błąd" : firstNumber / secondNumber;
  }

  display.value = result;

  firstNumber = null;
  secondNumber = null;
  operator = null;
}

function clearDisplay() {
  display.value = "";
  firstNumber = null;
  secondNumber = null;
  operator = null;
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}
function add(a, b) {
  return a + b;
}
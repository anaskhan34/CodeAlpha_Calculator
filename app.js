// Calculator State
const calculator = {
  displayValue: "0",
  firstOperand: null,
  waitingForSecondOperand: false,
  operator: null,
  history: "",
};

// DOM Elements
const display = document.getElementById("display");
const historyDisplay = document.getElementById("history");
const buttons = document.querySelectorAll(".btn, .func-btn");
const themeSwitch = document.getElementById("theme-switch");

// Update Display
function updateDisplay() {
  display.textContent = calculator.displayValue;
  historyDisplay.textContent = calculator.history;
}

// Reset Calculator
function resetCalculator() {
  calculator.displayValue = "0";
  calculator.firstOperand = null;
  calculator.waitingForSecondOperand = false;
  calculator.operator = null;
  calculator.history = "";
  updateDisplay();
}

// Clear Entry
function clearEntry() {
  calculator.displayValue = "0";
  updateDisplay();
}

// Input Digit
function inputDigit(digit) {
  const { displayValue, waitingForSecondOperand } = calculator;

  if (waitingForSecondOperand === true) {
    calculator.displayValue = digit;
    calculator.waitingForSecondOperand = false;
  } else {
    calculator.displayValue =
      displayValue === "0" ? digit : displayValue + digit;
  }

  updateDisplay();
}

// Input Decimal
function inputDecimal() {
  if (calculator.waitingForSecondOperand === true) {
    calculator.displayValue = "0.";
    calculator.waitingForSecondOperand = false;
    updateDisplay();
    return;
  }

  if (!calculator.displayValue.includes(".")) {
    calculator.displayValue += ".";
    updateDisplay();
  }
}

// Handle Operator
function handleOperator(nextOperator) {
  const { firstOperand, displayValue, operator } = calculator;
  const inputValue = parseFloat(displayValue);

  // Update history
  if (operator && calculator.waitingForSecondOperand) {
    calculator.operator = nextOperator;
    calculator.history = calculator.history.slice(0, -1) + nextOperator;
    updateDisplay();
    return;
  }

  if (firstOperand === null && !isNaN(inputValue)) {
    calculator.firstOperand = inputValue;
  } else if (operator) {
    const result = calculate(firstOperand, inputValue, operator);

    calculator.displayValue = `${parseFloat(result.toFixed(7))}`;
    calculator.firstOperand = result;
  }

  calculator.waitingForSecondOperand = true;
  calculator.operator = nextOperator;

  // Update history
  if (calculator.history === "") {
    calculator.history = `${calculator.displayValue} ${nextOperator}`;
  } else {
    calculator.history = `${calculator.firstOperand} ${nextOperator}`;
  }

  updateDisplay();
}

// Calculate Result
function calculate(firstOperand, secondOperand, operator) {
  switch (operator) {
    case "add":
      return firstOperand + secondOperand;
    case "subtract":
      return firstOperand - secondOperand;
    case "multiply":
      return firstOperand * secondOperand;
    case "divide":
      if (secondOperand === 0) {
        alert("Cannot divide by zero!");
        resetCalculator();
        return 0;
      }
      return firstOperand / secondOperand;
    default:
      return secondOperand;
  }
}

// Perform Calculation
function performCalculation() {
  const { firstOperand, displayValue, operator } = calculator;
  const inputValue = parseFloat(displayValue);

  if (operator && calculator.waitingForSecondOperand === false) {
    const result = calculate(firstOperand, inputValue, operator);

    calculator.displayValue = `${parseFloat(result.toFixed(7))}`;
    calculator.history = `${firstOperand} ${getOperatorSymbol(operator)} ${inputValue} =`;
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
    updateDisplay();
  }
}

// Get Operator Symbol
function getOperatorSymbol(operator) {
  switch (operator) {
    case "add":
      return "+";
    case "subtract":
      return "−";
    case "multiply":
      return "×";
    case "divide":
      return "÷";
    default:
      return "";
  }
}

// Handle Percentage
function handlePercentage() {
  const currentValue = parseFloat(calculator.displayValue);
  calculator.displayValue = (currentValue / 100).toString();
  updateDisplay();
}

// Toggle Sign
function toggleSign() {
  const currentValue = parseFloat(calculator.displayValue);
  calculator.displayValue = (-currentValue).toString();
  updateDisplay();
}

// Square
function calculateSquare() {
  const currentValue = parseFloat(calculator.displayValue);
  calculator.displayValue = (currentValue * currentValue).toString();
  calculator.history = `sqr(${currentValue})`;
  updateDisplay();
}

// Square Root
function calculateSquareRoot() {
  const currentValue = parseFloat(calculator.displayValue);

  if (currentValue < 0) {
    alert("Cannot calculate square root of negative number!");
    return;
  }

  calculator.displayValue = Math.sqrt(currentValue).toString();
  calculator.history = `√(${currentValue})`;
  updateDisplay();
}

// Handle Button Click
function handleButtonClick(event) {
  const { target } = event;

  if (
    !target.classList.contains("btn") &&
    !target.classList.contains("func-btn")
  ) {
    return;
  }

  // Check if button has data-number attribute
  if (target.hasAttribute("data-number")) {
    const number = target.getAttribute("data-number");

    if (number === ".") {
      inputDecimal();
    } else {
      inputDigit(number);
    }
    return;
  }

  // Check if button has data-action attribute
  if (target.hasAttribute("data-action")) {
    const action = target.getAttribute("data-action");

    switch (action) {
      case "clear":
        resetCalculator();
        break;
      case "clear-entry":
        clearEntry();
        break;
      case "percent":
        handlePercentage();
        break;
      case "toggle-sign":
        toggleSign();
        break;
      case "square":
        calculateSquare();
        break;
      case "square-root":
        calculateSquareRoot();
        break;
      case "equals":
        performCalculation();
        break;
      default:
        handleOperator(action);
        break;
    }
    return;
  }
}

// Handle Keyboard Input
function handleKeyboardInput(event) {
  const { key } = event;

  // Prevent default behavior for calculator keys
  if (/[\d+\-*/.=]|Enter|Escape|Backspace/.test(key)) {
    event.preventDefault();
  }

  // Number keys (0-9)
  if (/\d/.test(key)) {
    inputDigit(key);
    return;
  }

  // Decimal point
  if (key === "." || key === ",") {
    inputDecimal();
    return;
  }

  // Operators
  if (key === "+") {
    handleOperator("add");
    return;
  }

  if (key === "-") {
    handleOperator("subtract");
    return;
  }

  if (key === "*") {
    handleOperator("multiply");
    return;
  }

  if (key === "/") {
    handleOperator("divide");
    return;
  }

  // Equals or Enter
  if (key === "=" || key === "Enter") {
    performCalculation();
    return;
  }

  // Clear or Escape
  if (key === "Escape" || key === "Delete") {
    resetCalculator();
    return;
  }

  // Clear entry or Backspace
  if (key === "Backspace") {
    clearEntry();
    return;
  }

  // Percentage
  if (key === "%") {
    handlePercentage();
    return;
  }
}

// Toggle Theme
function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  const icon = themeSwitch.querySelector("i");
  const isDarkMode = document.body.classList.contains("dark-mode");

  if (isDarkMode) {
    icon.className = "fas fa-sun";
    themeSwitch.innerHTML = '<i class="fas fa-sun"></i> Toggle Light Mode';
    localStorage.setItem("calculator-theme", "dark");
  } else {
    icon.className = "fas fa-moon";
    themeSwitch.innerHTML = '<i class="fas fa-moon"></i> Toggle Dark Mode';
    localStorage.setItem("calculator-theme", "light");
  }
}

// Load Theme from Local Storage
function loadTheme() {
  const savedTheme = localStorage.getItem("calculator-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeSwitch.innerHTML = '<i class="fas fa-sun"></i> Toggle Light Mode';
  }
}

// Add Button Animation
function animateButton(button) {
  button.style.transform = "scale(0.95)";

  setTimeout(() => {
    button.style.transform = "";
  }, 100);
}

// Event Listeners
buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    handleButtonClick(event);
    animateButton(button);
  });
});

document.addEventListener("keydown", handleKeyboardInput);
themeSwitch.addEventListener("click", toggleTheme);

// Initialize Calculator
resetCalculator();
loadTheme();

// Display welcome message in history
setTimeout(() => {
  calculator.history = "Ready to calculate!";
  updateDisplay();
}, 500);

const input = document.querySelector("input");
const numbers = document.querySelectorAll(".number");
const decimal = document.querySelector(".decimal");
const equal = document.querySelector(".equal");
const operators = document.querySelectorAll(".operator");
const firstDisplay = document.querySelector(".first-display");
const clear = document.querySelector(".clear");

let firstno = "";
let secondno = "";
let operatorval = "";

function calculate() {
  let a = parseFloat(firstno);
  let b = parseFloat(secondno);

  if (operatorval === "+") input.value = a + b;
  if (operatorval === "-") input.value = a - b;
  if (operatorval === "*") input.value = a * b;
  if (operatorval === "/") input.value = b !== 0 ? a / b : "Error";
  if (operatorval === "%") input.value = a % b;

  firstno = String(input.value);
  secondno = "";
  operatorval = "";
  firstDisplay.textContent = "";
  firstDisplay.classList.remove("show");
}

function appendNumber(digit) {
  if (operatorval === "") {
    firstno += digit;
    input.value = firstno;
  } else {
    secondno += digit;
    input.value = firstno + operatorval + secondno;
  }
}

function appendDecimal() {
  if (operatorval === "") {
    if (!firstno.includes(".")) {
      firstno += firstno === "" ? "0." : ".";
      input.value = firstno;
    }
  } else {
    if (!secondno.includes(".")) {
      secondno += secondno === "" ? "0." : ".";
      input.value = firstno + operatorval + secondno;
    }
  }
}

function handleOperator(op) {
  if (firstno === "") {
    input.value = "FUCK YOU!";
    document.querySelectorAll(".btn").forEach(function (button) {
      button.disabled = true;
    });
    setTimeout(() => {
      input.value = "";
      document.querySelectorAll(".btn").forEach(function (button) {
        button.disabled = false;
      });
    }, 1000);
    return;
  }

  if (secondno !== "") {
    calculate();
  }

  operatorval = op;
  firstDisplay.textContent = firstno + " " + operatorval;
  firstDisplay.classList.add("show");
  input.value = "";
}

function clearAll() {
  firstno = "";
  secondno = "";
  operatorval = "";
  input.value = "";
  firstDisplay.textContent = "";
  firstDisplay.classList.remove("show");
}

// ---------- Number buttons ----------
numbers.forEach(function (no) {
  no.addEventListener("click", function () {
    appendNumber(no.textContent);
  });
});

// ---------- Decimal button ----------
if (decimal) {
  decimal.addEventListener("click", function () {
    appendDecimal();
  });
}

// ---------- Operator buttons ----------
operators.forEach(function (op) {
  op.addEventListener("click", function (e) {
    handleOperator(e.target.textContent);
  });
});

// ---------- Equal button ----------
equal.addEventListener("click", function () {
  if (firstno !== "" && operatorval !== "" && secondno !== "") {
    calculate();
  }
});

// ---------- Clear button ----------
clear.addEventListener("click", clearAll);

// ---------- Keyboard support ----------
window.addEventListener("keydown", function (e) {
  const numberKeys = "0123456789";
  const operatorKeys = "+-*/%";

  if (numberKeys.includes(e.key)) {
    appendNumber(e.key);
  }

  if (e.key === ".") {
    appendDecimal();
  }

  if (operatorKeys.includes(e.key)) {
    handleOperator(e.key);
  }

  if (e.key === "Enter" || e.key === "=") {
    if (firstno === "" || operatorval === "" || secondno === "") {
      input.value = "Bye Bye!";
      setTimeout(() => {
        input.value = firstno || "";
      }, 1000);
    } else {
      calculate();
    }
  }

  if (e.key === "Escape") {
    clearAll();
  }

  if (e.key === "Backspace") {
    if (operatorval === "") {
      firstno = firstno.slice(0, -1);
      input.value = firstno;
    } else {
      secondno = secondno.slice(0, -1);
      input.value = firstno + operatorval + secondno;
    }
  }
});
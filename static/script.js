
const display = document.getElementById("display");
const expression = document.getElementById("expression");

let current = "0";
let firstNumber = null;
let operator = null;
let waitingForSecond = false;

function updateDisplay() {
    display.textContent = current;
}

function clearCalculator() {
    current = "0";
    firstNumber = null;
    operator = null;
    waitingForSecond = false;
    expression.textContent = "Ready to calculate";
    updateDisplay();
}

function inputNumber(number) {
    if (current === "Error") clearCalculator();

    if (waitingForSecond) {
        current = number === "." ? "0." : number;
        waitingForSecond = false;
    } else if (number === ".") {
        if (!current.includes(".")) current += ".";
    } else {
        current = current === "0" ? number : current + number;
    }

    updateDisplay();
}

function chooseOperator(nextOperator) {
    if (current === "Error") return;

    if (operator && !waitingForSecond) {
        calculateResult();
    }

    firstNumber = Number(current);
    operator = nextOperator;
    waitingForSecond = true;

    expression.textContent =
        `${firstNumber} ${nextOperator}`;
}

async function calculateResult() {
    if (operator === null || waitingForSecond) return;

    const secondNumber = Number(current);
    const first = firstNumber;
    const selectedOperator = operator;

    expression.textContent =
        `${first} ${selectedOperator} ${secondNumber} =`;

    try {
        const response = await fetch("/calculate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                num1: first,
                operator: selectedOperator,
                num2: secondNumber
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        current = String(Number(data.result.toPrecision(12)));
        updateDisplay();

        firstNumber = null;
        operator = null;
        waitingForSecond = true;

    } catch (error) {
        current = "Error";
        display.textContent = error.message;
        firstNumber = null;
        operator = null;
        waitingForSecond = true;
    }
}

function deleteNumber() {
    if (current === "Error") {
        clearCalculator();
        return;
    }

    if (waitingForSecond) return;

    current = current.length > 1 ? current.slice(0, -1) : "0";
    updateDisplay();
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        inputNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

document.querySelector('[data-action="clear"]')
    .addEventListener("click", clearCalculator);

document.querySelector('[data-action="delete"]')
    .addEventListener("click", deleteNumber);

document.querySelector('[data-action="calculate"]')
    .addEventListener("click", calculateResult);

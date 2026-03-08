// Calculator Program
// const display = document.getElementById('display');

// function appendToDisplay(input) {
//     display.value += input;
// }

// function clearDisplay() {
//     display.value = '';
//  } 

// function calculate() {
//     try {
//         display.value = eval(display.value);
//     }       
//     catch (error) {     
//         display.value = 'Error';
//     }   
// }


const display = document.getElementById("display");

let firstOperand = "";
let secondOperand = "";
let currentOperator = null;

function appendToDisplay(num) {

    // typing first number
    if (currentOperator === null) {
        firstOperand += num;
        display.value = firstOperand;
    } 
    
    // typing second number
    else {
        secondOperand += num;
        display.value = firstOperand + currentOperator + secondOperand;
    }
}

function chooseOperator(op) {

    if (firstOperand === "") return;
    if (currentOperator !== null && secondOperand !== "") {
        calculate();
    }

    currentOperator = op;
    display.value = firstOperand + currentOperator;
}

function clearDisplay() {
    display.value = "";
    firstOperand = "";
    secondOperand = "";
    currentOperator = null;
}

function calculate() {
    if (firstOperand === "" || currentOperator === null || secondOperand === "")
        return;

    const a = parseFloat(firstOperand);
    const b = parseFloat(secondOperand);
    let result = 0;

    switch (currentOperator) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/":
            if (b === 0) {
                display.value = "Error";
                clearDisplay();
                return;
            }
            result = a / b;
            break;
    }

    display.value = result;
    firstOperand = result.toString();
    secondOperand = "";
    currentOperator = null;
}





const display = document.getElementById('display');

let firstNumber = '';
let operator = '';


document.getElementById("btn-7").addEventListener("click", function() {
    display.value += '7';
});

document.getElementById("btn-8").addEventListener("click", function() {
    display.value += '8';
});

document.getElementById("btn-9").addEventListener("click", function() {
    display.value += '9';
});

document.getElementById("btn-4").addEventListener("click", function() {
    display.value += '4';
});

document.getElementById("btn-5").addEventListener("click", function() {
    display.value += '5';
});

document.getElementById("btn-6").addEventListener("click", function() {
    display.value += '6';
});

document.getElementById("btn-1").addEventListener("click", function() {
    display.value += '1';
});

document.getElementById("btn-2").addEventListener("click", function() {
    display.value += '2';
});

document.getElementById("btn-3").addEventListener("click", function() {
    display.value += '3';
});

document.getElementById("btn-0").addEventListener("click", function() {
    display.value += '0';
});

document.getElementById("btn-clear").addEventListener("click", function() {
    display.value = '';
});

document.getElementById("btn-add").addEventListener("click", function() {
    firstNumber = display.value;
    operator = '+';
    display.value = Number(firstNumber) + ' + ';
});

document.getElementById("btn-subtract").addEventListener("click", function() {
    firstNumber = display.value;
    operator = '-';
    display.value = Number(firstNumber) + ' - ';
});

document.getElementById("btn-multiply").addEventListener("click", function() {
    firstNumber = display.value;
    operator = '*';
    display.value = Number(firstNumber) + ' * ';
});

document.getElementById("btn-divide").addEventListener("click", function() {
    firstNumber = display.value;
    operator = '/';
    display.value = Number(firstNumber) + ' / ';
});

document.getElementById("btn-dot").addEventListener("click", function() {
    display.value += '.';
});

document.getElementById("btn-equals").addEventListener("click", function() {
    let parts = display.value.split(' ');
    let num1 = Number(firstNumber);
    let num2 = Number(parts[2]);
    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            result = num1 / num2;
            break;
        default:
            result = 'Error';
    }
    if (isNaN(result) || result === Infinity || result === "NaN") {
        result = 'Error';
    }

    display.value = result;
});
const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");
const zero = document.getElementById("zero");
const doubleZero = document.getElementById("double-zero");
const dot = document.getElementById("dot");
const subtraction = document.getElementById("subtract");
const addition = document.getElementById("add");
const multiplication = document.getElementById("multiply");
const division = document.getElementById("divide");
const equal = document.getElementById("equal-to");
const display = document.getElementById("display");
const deleteBtn = document.getElementById("delete");
const clearBtn = document.getElementById("clear");


function toDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try{
        display.value = eval(display.value);
    }
    catch(error) {
        display.value = "Error"
    }
}

one.addEventListener("click", () => toDisplay("1"));
two.addEventListener("click", () => toDisplay("2"));
three.addEventListener("click", () => toDisplay("3"));
four.addEventListener("click", () => toDisplay("4"));
five.addEventListener("click", () => toDisplay("5"));
six.addEventListener("click", () => toDisplay("6"));
seven.addEventListener("click", () => toDisplay("7"));
eight.addEventListener("click", () => toDisplay("8"));
nine.addEventListener("click", () => toDisplay("9"));
zero.addEventListener("click", () => toDisplay("0"));
doubleZero.addEventListener("click", () => toDisplay("00"));
dot.addEventListener("click", () => toDisplay("."));
addition.addEventListener("click", () => toDisplay("+"));
subtraction.addEventListener("click", () => toDisplay("-"));
multiplication.addEventListener("click", () => toDisplay("*"));
division.addEventListener("click", () => toDisplay("/"));
equal.addEventListener("click", calculate);
clearBtn.addEventListener("click", clearDisplay);
deleteBtn.addEventListener("click", () => {
    display.value = display.value.slice(0, -1);
});

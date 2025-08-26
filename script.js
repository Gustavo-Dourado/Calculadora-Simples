const globalState = {
    firstNumber: null,
    operator: null,
    secondNumber: null,
    lastButton: null, 
};

const OPERATORS = {
    sum: "sum",
    sub: "sub",
    pro: "pro",
    div: "div",
    equal: "equal",
};

const BUTTONS = {
    numbers: "numbers",
    operators: "operators",
    equal: "equal",
}

const display = document.querySelector(".display");

const numbersContainer = document.querySelector(".numbers-controls");
const operatorsContainer = document.querySelector(".operators-controls");

//Event Listeners
numbersContainer.addEventListener('click', (e) => handleNumberClick(e.target, globalState));

function handleNumberClick(element, globalState){
    
    if (!element.className.includes("button")) return;

    const stringNumber = element.id.slice(-1);
    const numberValueString = processNumber(stringNumber, globalState);
    updateDisplay(numberValueString);
}

function processNumber(stringNumber, globalState){

    const valueLastButton = globalState.lastButton;
    globalState.lastButton = BUTTONS.numbers;

    if(valueLastButton === BUTTONS.equal){
        globalState.secondNumber = null;
        return globalState.firstNumber = stringNumber;
    }

    if(!globalState.firstNumber) 
        return globalState.firstNumber = stringNumber;

    if(!globalState.secondNumber){

        if(valueLastButton !== BUTTONS.operators)
            return globalState.firstNumber += stringNumber;
        else
            return globalState.secondNumber = stringNumber;
    }

    return globalState.secondNumber += stringNumber;
}

function updateDisplay(stringNumber){
    const parsedNumber = parseFloat(stringNumber);
    display.textContent = parsedNumber.toLocaleString("pt-br",{maximumFractionDigits: 3});
}
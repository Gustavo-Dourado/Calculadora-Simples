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
const clearButton = document.querySelector("#clear-button");
const backspaceButton = document.querySelector("#backspace-button");
const floatPointer = document.querySelector("#float-pointer");

//Event Listeners
numbersContainer.addEventListener('click', (e) => handleNumberClick(e.target, globalState));
operatorsContainer.addEventListener('click', (e) => handleOperatorClick(e.target, globalState));
clearButton.addEventListener('click', () => handleClearClick(globalState));
backspaceButton.addEventListener('click', () => handleBackspaceClick(globalState));
floatPointer.addEventListener('click', () => handleFloatPointer(globalState));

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

    if(isNaN(parsedNumber)){
        display.textContent = "";
        return;
    }

    if(stringNumber.includes("."))
        display.textContent = parsedNumber.toLocaleString("pt-br",{minimumFractionDigits: 1, maximumFractionDigits: 3});
    else
        display.textContent = parsedNumber.toLocaleString("pt-br",{maximumFractionDigits: 3});
}

function handleOperatorClick(element, globalState){

    if (!element.className.includes("button")) return;

    const hifenPosition = element.id.indexOf("-");
    const operatorValue = element.id.substring(0, hifenPosition);
    checkOperator(operatorValue, globalState);
}

function checkOperator(stringOperator, globalState){
    if(stringOperator === OPERATORS.equal){
        handleEqual(globalState);
    }else{
        handleOperator(stringOperator, globalState);
    }
}

function handleEqual(globalState){

    if(!globalState.firstNumber || !globalState.secondNumber || !globalState.operator) return;

    const result = executeOperation(globalState);

    if(result === null){
        globalState.secondNumber = null;
        updateDisplay(globalState.firstNumber);
        return;    
    }
    
    updateDisplay(result.toString());
    globalState.firstNumber = result.toString();
    globalState.lastButton = BUTTONS.equal;
}

function handleOperator(stringOperator, globalState){

    if(!Object.keys(OPERATORS).includes(stringOperator))
        throw new Error(`ReferenceError: operador não encontrado`);
    
    const lastButton = globalState.lastButton;
    globalState.operator = OPERATORS[stringOperator];
    globalState.lastButton = BUTTONS.operators;

    if(lastButton === BUTTONS.operators) return;
    
    if(!globalState.firstNumber){
        globalState.firstNumber = "0";
        return;
    }

    if(lastButton === BUTTONS.equal){
        globalState.secondNumber = null;
        return;
    }
    if(!globalState.secondNumber) return;
    
    const result = executeOperation(globalState);
    updateDisplay(result.toString());

    globalState.firstNumber = result.toString();
}

function executeOperation(globalState){

    const parsedFirst = parseFloat(globalState.firstNumber);
    const parsedSecond = parseFloat(globalState.secondNumber);

    switch(globalState.operator){
        case OPERATORS.sum: return parsedFirst + parsedSecond;
        case OPERATORS.sub: return parsedFirst - parsedSecond;
        case OPERATORS.pro: return parsedFirst * parsedSecond;
        case OPERATORS.div: {
            if(divisionIsValid(parsedSecond)) 
                return parsedFirst / parsedSecond;
            else
                return null;
        }
    }
}

const divisionIsValid = (number) =>{
    if(number === 0){
        alert("Não podemos fazer divisão por zero, tente outro número");
        return false;
    }

    return true;
}

function handleClearClick(globalState){
    resetCalculator(globalState);
    updateDisplay();
}

function resetCalculator(globalState){
    globalState.firstNumber = null;
    globalState.secondNumber = null;
    globalState.operator = null;
    globalState.lastButton = null;
}

function handleBackspaceClick(globalState){
    if(globalState.lastButton !== BUTTONS.numbers) return;
    const remainderNumber = eraseLastDigit(globalState);
    updateDisplay(remainderNumber);
}

function eraseLastDigit(globalState){
    if(!globalState.secondNumber){
        const first = globalState.firstNumber;
        globalState.firstNumber = first.substring(0, first.length - 1);
        return globalState.firstNumber;
    }
    
    const second = globalState.secondNumber;
    globalState.secondNumber = second.substring(0, second.length - 1);
    return globalState.secondNumber;
}

function handleFloatPointer(globalState){

    if(globalState.lastButton === BUTTONS.numbers || !globalState.lastButton)
        addFloatPointer(globalState);
}

function addFloatPointer(globalState){
    if(!globalState.secondNumber){

        if(!globalState.firstNumber)
            globalState.firstNumber = "0";
        
        if(globalState.firstNumber.includes(".")) return;

        display.textContent = globalState.firstNumber + ",";
        globalState.firstNumber += ".";
        return;
    }

    if(!globalState.secondNumber)
        globalState.secondNumber = "0";
    
    if(globalState.secondNumber.includes(".")) return;

    display.textContent = globalState.firstNumber + ",";
    globalState.secondNumber += ".";

    return;
}
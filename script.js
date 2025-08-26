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
const equalButton = document.querySelector("#equal-button");

//Event Listeners
numbersContainer.addEventListener('click', (e) => handleNumberClick(e.target, globalState));
operatorsContainer.addEventListener('click', (e) => handleOperatorClick(e.target, globalState))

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
    const lastButton = globalState.lastButton;
    globalState.lastButton = BUTTONS.equal;

    if(!globalState.firstNumber || !globalState.secondNumber || !globalState.operator) return;

    //Function execute operation
    //atualiza os valores globais: firstNumber e lastButton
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

    if(lastButton === BUTTONS.equal) return;

    if(!globalState.secondNumber) return;
    
    console.log("Executou a operação");
}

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
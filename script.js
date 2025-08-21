
let globalState = {
    firstNumber: null,
    secondNumber: null,
    result: null,
    operator: null,
    //lastBtn: null, 
};

const operators = {
    add: "add",
    sub: "sub",
    prod: "prod",
    divi: "divi",
    equal: "equal"
};

//get calc elements
const display = document.querySelector(".display");
const editingContainer = document.querySelector(".editing-controls");
const numbersContainer = document.querySelector(".numbers-controls");
const operatorsContainer = document.querySelector(".operator-controls");

//Caso quando clica em algum número
numbersContainer.addEventListener('click', (e) => handleNumberClick(e.target, globalState));

function handleNumberClick(element, globalState){
    
    if (!element.className.includes("button")) return;
    const valueNumber = element.id.slice(-1);
    defineNumber(valueNumber, globalState);
}

function defineNumber(number, globalState){
    
    if(!globalState.firstNumber){
        globalState.firstNumber = number;
        updateDisplay(globalState.firstNumber);
        return;
    }

    if(!globalState.operator){
        globalState.firstNumber += number;
        updateDisplay(globalState.firstNumber);
        return;
    }

    if(!globalState.secondNumber){
        globalState.secondNumber = number;
        updateDisplay(globalState.secondNumber);
    } else{
        globalState.secondNumber += number;
        updateDisplay(globalState.secondNumber);
    }
}

function updateDisplay(number){
    display.textContent = number;
}

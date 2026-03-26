const display = document.getElementById('display');
const history = document.getElementById('history');

let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        if (currentInput === '0' && num !== '•') {
            currentInput = num;
        } else if (num === '•' && currentInput.includes('.')) {
            return;
        } else {
            currentInput += (num === '•' ? '.' : num);
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    const operators = { '÷': '/', '×': '*', '−': '-' };
    const normalizedOp = operators[op] || op;

    if (currentInput === '') return;

    if (previousInput === '' || operation === null) {
        previousInput = currentInput;
        currentInput = '';
    } else if (currentInput !== '') {
        // Calculate intermediate result
        const result = performOperation(previousInput, currentInput, operation);
        previousInput = result.toString();
        currentInput = '';
        display.textContent = previousInput;
    }

    operation = normalizedOp;
    history.textContent = previousInput + ' ' + op;
    shouldResetDisplay = true;
}

function performOperation(prev, curr, op) {
    const p = parseFloat(prev);
    const c = parseFloat(curr);

    if (isNaN(p) || isNaN(c)) return 0;

    switch (op) {
        case '+':
            return p + c;
        case '-':
            return p - c;
        case '*':
            return p * c;
        case '/':
            return c === 0 ? 0 : p / c;
        default:
            return c;
    }
}

function calculate() {
    if (operation === null || previousInput === '' || currentInput === '') return;

    const result = performOperation(previousInput, currentInput, operation);
    const displayResult = Number.isInteger(result) ? result : result.toFixed(10).replace(/\.?0+$/, '');

    history.textContent = previousInput + ' ' + (operation === '/' ? '÷' : operation === '*' ? '×' : operation) + ' ' + currentInput + ' =';
    currentInput = displayResult.toString();
    previousInput = '';
    operation = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function deleteLastChar() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function shiftMode() {
    // Placeholder for shift mode
    alert('Shift mode not implemented in this web version');
}

function functionKey(key) {
    // Placeholder for function keys
    history.textContent = key + ' pressed';
}

// Initialize
updateDisplay();

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.') appendNumber('•');
    if (e.key === '+') appendOperator('+');
    if (e.key === '-') appendOperator('−');
    if (e.key === '*') appendOperator('×');
    if (e.key === '/') {
        e.preventDefault();
        appendOperator('÷');
    }
    if (e.key === 'Enter') {
        e.preventDefault();
        calculate();
    }
    if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLastChar();
    }
    if (e.key === 'Escape') clearDisplay();
});

const calculationHistory = [];

function addToHistory(num1, num2, operator, result) {
    const calculation = {
        operands: [num1, num2],
        operator: operator,
        result: result
    };
    calculationHistory.push(calculation);
}

function displayHistory() {
    if (calculationHistory.length === 0) {
        console.log("You have no stored calculations.");
        return;
    }

    console.log("\n--- Calculation History ---");
    calculationHistory.forEach((item, index) => {
        const [a, b] = item.operands;
        console.log(`${index + 1}: ${a} ${item.operator} ${b} = ${item.result}`);
    });
}

function add(num1, num2) {
    const result = num1 + num2;
    addToHistory(num1, num2, '+', result);
    return result;
}

function subtract(num1, num2) {
    const result = num1 - num2;
    addToHistory(num1, num2, '-', result);
    return result;
}

function multiply(num1, num2) {
    const result = num1 * num2;
    addToHistory(num1, num2, '*', result);
    return result;
}

function divide(num1, num2) {
    if (num2 === 0) {
        console.log("Error: Division by zero.");
        return null;
    }
    const result = num1 / num2;
    addToHistory(num1, num2, '/', result);
    return result;
}

// Example usage
add(10, 5);
subtract(20, 8);
multiply(4, 3);
divide(100, 2);
displayHistory();

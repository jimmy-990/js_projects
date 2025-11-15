const num1 = 50;
const num2 = 10;
const operation = "divide";
let result;
let symbol;

switch (operation) {
    case "add":
        result = num1 + num2;
        symbol = "+";
        break;

    case "subtract":
        result = num1 - num2;
        symbol = "-";
        break;

    case "multiply":
        result = num1 * num2;
        symbol = "*";
        break;

    case "divide":
        result = num1 / num2;
        symbol = "/";
        break;

    default:
        console.log("Invalid Operation");
        process.exit();
}
console.log("Operation Completed");
console.log(`  ${num1} ${symbol} ${num2} =`);
console.log(`  ${result}`);
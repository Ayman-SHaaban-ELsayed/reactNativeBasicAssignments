//4  Write a function calculateEven that takes an array ( Array ) as a parameter for the function and
// calculates the sum of even numbers in the array.
//
// JS / TS
//
// [1, 4, 2, 5, -1, 8]
// 14
import * as readline from "node:readline";

function calculateEven(arr: number[]): number {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            sum += arr[i];
        }
    }

    return sum;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const numbers: number[] = [];

function askForNumber(): void {
    rl.question("Enter a number (or leave empty and press Enter to finish): ", (answer: string) => {
        const trimmed = answer.trim();

        if (trimmed === "") {
            rl.close();
            const result = calculateEven(numbers);
            console.log("Entered array:", numbers);
            console.log("Sum of even numbers:", result);
            return;
        }

        const num = Number(trimmed);
        if (Number.isNaN(num)) {
            console.log("Invalid value. Enter a valid number or leave empty to finish.");
        } else {
            numbers.push(num);
        }

        askForNumber();
    });
}

console.log("=========================")
console.log("=========================")
askForNumber();
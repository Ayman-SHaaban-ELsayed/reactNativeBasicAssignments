// 1-
// Write a function getMin that takes an array ( Array ) as a parameter for the function and returns the
// minimum value of the array.
// import * as readline from "node:readline";
// import * as process from "node:process";

import * as readline from "node:readline";

function getMin(arr: number[]): number | undefined {
    if (arr.length === 0) {
        return undefined;
    }

    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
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
            const result = getMin(numbers);
            console.log("Entered array:", numbers);
            console.log("Minimum value:", result);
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
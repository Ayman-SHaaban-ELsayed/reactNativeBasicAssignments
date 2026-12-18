//7
// Write a function reverseArray that takes an array of integers ( Array ) as a parameter and displays
// them in the reverse of the order in which they were passed.
//
// JS / TS
//
// [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// 10 9 8 7 6 5 4 3 2 1
import * as readline from "node:readline";

function reverseArray(arr: number[]): void {
    if (arr.length === 0) {
        console.log("No numbers entered.");
        return;
    }

    const reversed: number[] = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }

    console.log(reversed.join(" "));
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
            console.log("Entered array:", numbers);
            reverseArray(numbers);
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
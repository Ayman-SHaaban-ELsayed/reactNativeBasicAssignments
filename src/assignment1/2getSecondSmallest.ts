// 2-
// Write a function getSecondSmallest that takes an array ( Array ) as a parameter and returns the
// second smallest element in the array.
import * as readline from "node:readline";

function getSecondSmallest(arr: number[]): number | undefined {
    if (arr.length < 2) {
        return undefined;
    }

    let smallest = Infinity;
    let secondSmallest = Infinity;

    for (let i = 0; i < arr.length; i++) {
        const current = arr[i];
        if (current < smallest) {
            secondSmallest = smallest;
            smallest = current;
        } else if (current > smallest && current < secondSmallest) {
            secondSmallest = current;
        }
    }

    return secondSmallest === Infinity ? undefined : secondSmallest;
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
            const result = getSecondSmallest(numbers);
            console.log("Entered array:", numbers);
            console.log("Second smallest value:", result);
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
//8 Write a function getDistinctNumbers that takes an array of numbers ( Array ) as a parameter. The
// function should display the number of distinct numbers and the distinct numbers separated by exactly
// one space (i.e., if a number appears multiple times, it is displayed only once).
//
// JS / TS
//
// [1, 2, 3, 2, 1, 6, 3, 4, 5, 2]
// The number of distinct numbers is 6
// The distinct numbers are: 1 2 3 6 4 5
import * as readline from "node:readline";

function getDistinctNumbers(arr: number[]): void {
    if (arr.length === 0) {
        console.log("The number of distinct numbers is 0");
        console.log("The distinct numbers are:");
        return;
    }

    const distinct: number[] = [];

    for (let i = 0; i < arr.length; i++) {
        const current = arr[i];
        if (!distinct.includes(current)) {
            distinct.push(current);
        }
    }

    console.log(`The number of distinct numbers is ${distinct.length}`);
    console.log(`The distinct numbers are: ${distinct.join(" ")}`);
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
            getDistinctNumbers(numbers);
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
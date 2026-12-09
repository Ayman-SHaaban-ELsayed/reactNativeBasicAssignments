//3
// Write a function containsValue that takes an array ( Array ) and a target value as parameters. The
// function should check if the array contains the specific value; if it is in the array print "Yes", if it's not
// print "No".
//
// JS / TS
//
// [8, 0, 1, 5]
// 1
// Yes
import * as readline from "node:readline";

function containsValue(arr: number[], target: number): void {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            console.log("Yes");
            return;
        }
    }
    console.log("No");
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const numbers: number[] = [];

function askForArrayElements(): void {
    rl.question("Enter a number (or leave empty and press Enter to finish): ", (answer: string) => {
        const trimmed = answer.trim();

        if (trimmed === "") {
            askForTargetValue();
            return;
        }

        const num = Number(trimmed);
        if (Number.isNaN(num)) {
            console.log("Invalid value. Enter a valid number or leave empty to finish.");
        } else {
            numbers.push(num);
        }

        askForArrayElements();
    });
}

function askForTargetValue(): void {
    rl.question("Enter target value: ", (answer: string) => {
        const trimmed = answer.trim();
        const target = Number(trimmed);

        if (trimmed === "" || Number.isNaN(target)) {
            console.log("Invalid target value. Please enter a valid number.");
            askForTargetValue();
            return;
        }

        rl.close();
        console.log("Entered array:", numbers);
        console.log("Target value:", target);
        containsValue(numbers, target);
    });
}

console.log("=========================")
console.log("=========================")
askForArrayElements();
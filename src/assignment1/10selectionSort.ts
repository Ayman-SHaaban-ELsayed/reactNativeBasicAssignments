//Write the function selectionSort that takes an array ( Array ) as a parameter and sorts it. Hint: search
// about selection sort and implement it.
//
// JS / TS
//
// [1, 0, 3, 6, 2, 5]
// [0, 1, 2, 3, 5, 6]
import * as readline from "node:readline";

function selectionSort(arr: number[]): number[] {
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        if (minIndex !== i) {
            const temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        }
    }

    return arr;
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
            const sortedArray = selectionSort([...numbers]);
            console.log("Sorted array:", sortedArray);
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
// 9 Modify the above function in the previous problem to be countGeneral which takes the array
// ( Array ) as a parameter and counts occurrences of every number in the array and prints it.
//     JS / TS
//
//     [1, 2, 3, 1, 3, 6]
// 1->2
// 2->1
// 3->2
// 6->1
import * as readline from "node:readline";

function countGeneral(arr: number[]): void {
    if (arr.length === 0) {
        console.log("No numbers entered.");
        return;
    }

    const counts = new Map<number, number>();

    for (let i = 0; i < arr.length; i++) {
        const current = arr[i];
        counts.set(current, (counts.get(current) ?? 0) + 1);
    }

    for (const [num, count] of counts.entries()) {
        console.log(`${num}->${count}`);
    }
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
            countGeneral(numbers);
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

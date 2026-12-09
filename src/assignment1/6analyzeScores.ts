// 6 Write a function analyzeScores that takes an array of scores ( Array ) as a parameter. The function
// should calculate the average, then determine and print how many scores are above or equal to the
// average and how many scores are below the average.
//
//     JS / TS
//
//     [8, 5, 1, 3]
// Above average: 2
// Below average: 2
// Equal average: 0
import * as readline from "node:readline";

function analyzeScores(scores: number[]): void {
    if (scores.length === 0) {
        console.log("No scores entered.");
        return;
    }

    let sum = 0;
    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }

    const average = sum / scores.length;

    let aboveCount = 0;
    let belowCount = 0;
    let equalCount = 0;

    for (let i = 0; i < scores.length; i++) {
        const score = scores[i];
        if (score > average) {
            aboveCount++;
        } else if (score < average) {
            belowCount++;
        } else {
            equalCount++;
        }
    }

    const aboveOrEqualCount = aboveCount + equalCount;

    console.log("Average:", average);
    console.log(`Above or equal average: ${aboveOrEqualCount}`);
    console.log(`Below average: ${belowCount}`);
    console.log(`Above average: ${aboveCount}`);
    console.log(`Below average: ${belowCount}`);
    console.log(`Equal average: ${equalCount}`);
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const scores: number[] = [];

function askForScore(): void {
    rl.question("Enter a number (or leave empty and press Enter to finish): ", (answer: string) => {
        const trimmed = answer.trim();

        if (trimmed === "") {
            rl.close();
            console.log("Entered scores:", scores);
            analyzeScores(scores);
            return;
        }

        const score = Number(trimmed);
        if (Number.isNaN(score)) {
            console.log("Invalid value. Enter a valid number or leave empty to finish.");
        } else {
            scores.push(score);
        }

        askForScore();
    });
}

console.log("=========================")
console.log("=========================")
askForScore();
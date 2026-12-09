//5 Write a function assignGrades that takes an array of student scores ( Array ) as a parameter. The
// function should get the best score, and then assign and print grades based on the following scheme:
// Grade is A if score is >= best score - 10;
// Grade is B if score is >= best score - 20;
// Grade is C if score is >= best score - 30;
// Grade is D if score is >= best score - 40;
// Grade is F otherwise.
//
// JS / TS
//
// [40, 55, 70, 58]
// Student 1 score is 40 and grade is C
// Student 2 score is 55 and grade is B
// Student 3 score is 70 and grade is A
// Student 4 score is 58 and grade is B
import * as readline from "node:readline";

function assignGrades(scores: number[]): void {
    if (scores.length === 0) {
        console.log("No scores entered.");
        return;
    }

    let bestScore = scores[0];
    for (let i = 1; i < scores.length; i++) {
        if (scores[i] > bestScore) {
            bestScore = scores[i];
        }
    }

    for (let i = 0; i < scores.length; i++) {
        const score = scores[i];
        let grade: string;

        if (score >= bestScore - 10) {
            grade = "A";
        } else if (score >= bestScore - 20) {
            grade = "B";
        } else if (score >= bestScore - 30) {
            grade = "C";
        } else if (score >= bestScore - 40) {
            grade = "D";
        } else {
            grade = "F";
        }

        console.log(`Student ${i + 1} score is ${score} and grade is ${grade}`);
    }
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
            assignGrades(scores);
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
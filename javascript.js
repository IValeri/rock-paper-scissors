function getComputerChoice() {
    let number = getRandomNum(3);

    if (number === 0) {
        return "rock";
    }
    else if (number === 1) {
        return "paper";
    }
    else {
        return "scissors";
    }
}

function getRandomNum(num) {
    return Math.floor(Math.random() * num);
}

let round = 0;

let humanScore = 0;
let computerScore = 0;
let score;

let computerChoice;
let humanChoice;

function playRound(event) {
    round =+ 1;
    humanChoice = event.target.textContent;
    computerChoice = getComputerChoice();

    compareResults(humanChoice, computerChoice);
}

function compareResults(humanChoice, computerChoice) {
    if ((computerChoice === "rock" && humanChoice === "paper") ||
        (computerChoice === "scissors" && humanChoice === "rock") ||
        (computerChoice === "paper" && humanChoice === "scissors")) {
        humanWin();
    }
    else if (computerChoice === humanChoice) {
        draw();
    }
    else {
        humanLose();
    }
}

function humanWin() {
    console.log("You win! ");
    printResult(humanChoice, computerChoice);
    humanScore ++;
    printScore();
}

function humanLose() {
    console.log("You lose! ");
    printResult(computerChoice, humanChoice);
    computerScore ++;
    printScore();
}

function draw() {
    console.log("It is draw!")
    printScore();
}

function printResult(choice1, choice2) {
    let result = `${choice1} beats ${choice2}.`;
    let char = result.charAt(0);
    char = char.toUpperCase();
    let part = result.slice(1);
    result = char + part;
    console.log(result);
}

function printScore() {
    score = `Score: ${humanScore}:${computerScore}`
    console.log(score);
}

function playGame() {
    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();

    playRound(humanChoice, computerChoice);

    console.log(`Your choice: ${humanChoice}.`)
    console.log(`Computer choice: ${computerChoice}.`)
    showResults();
}

function showResults() {
    console.log("---Results---");

    if (humanScore > computerScore) {
        console.log("Victory!")
    }
    else if (humanScore < computerScore) {
        console.log("Defeat!")
    }
    else {
        console.log("Draw!")
    }

    console.log("Total " + score);
}

const buttons = document.querySelector("#buttons");
buttons.addEventListener("click", playRound);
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
    printPlayersChoices();
    checkScore();
}

function compareResults(humanChoice, computerChoice) {
    if ((computerChoice === "rock" && humanChoice === "paper") ||
        (computerChoice === "scissors" && humanChoice === "rock") ||
        (computerChoice === "paper" && humanChoice === "scissors")) {
        humanWin();
    }
    else if (computerChoice === humanChoice) {
        draw(computerChoice);
    }
    else {
        humanLose();
    }
}

function humanWin() {
    roundResults.textContent = ("You win! ");
    printResult(humanChoice, computerChoice);
    humanScore ++;
    printScore();
}

function humanLose() {
    roundResults.textContent = ("You lose! ");
    printResult(computerChoice, humanChoice);
    computerScore ++;
    printScore();
}

function draw(choice) {
    roundResults.textContent = ("It is draw!")
    playersChoices.textContent = `Both of you chose ${choice}` 
    printScore();
}

function printResult(choice1, choice2) {
    let result = `${choice1} beats ${choice2}.`;
    let char = result.charAt(0);
    char = char.toUpperCase();
    let part = result.slice(1);
    result = char + part;
    playersChoices.textContent = (result);
}

function printScore() {
    score = `Score: ${humanScore}:${computerScore}`
    roundScore.textContent = (score);
}

function printPlayersChoices() {
    roundHumanChoice.textContent = (`Your choice: ${humanChoice}.`);
    roundComputerChoice.textContent = (`Computer choice: ${computerChoice}.`);
}

function checkScore(){
    if (humanScore == 5) {
        gameResults.textContent = "Victory!";
        buttons.remove();
    }
    else if (computerScore == 5) {
        gameResults.textContent = "Defeat!";
        buttons.remove();
    }
}

const roundResults = document.querySelector("#roundResults");
const playersChoices = document.querySelector("#playersChoices");
const roundScore = document.querySelector("#roundScore");
const roundHumanChoice = document.querySelector("#roundHumanChoice");
const roundComputerChoice = document.querySelector("#roundComputerChoice");
const gameResults = document.querySelector("#gameResults");

const buttons = document.querySelector("#buttons");
buttons.addEventListener("click", playRound);
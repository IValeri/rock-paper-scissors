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

function getHumanChoice() {
    let result = prompt("Make a choice:");
    return result.toLowerCase();
}


let round = 0;

let humanScore = 0;
let computerScore = 0;

let computerChoice;
let humanChoice;

function playRound(humanChoice, computerChoice) {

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
    humanScore = +1;
    printScore();
}

function humanLose() {
    console.log("You lose! ");
    printResult(computerChoice, humanChoice);
    computerScore = +1;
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
    console.log(`Score: ${humanScore}:${computerScore}`);
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        
        round++ ;
        console.log(`---Round: ${round}---`);

        humanChoice = getHumanChoice();
        computerChoice = getComputerChoice();

        playRound(humanChoice, computerChoice);

        console.log(`Your choice: ${humanChoice}.`)
        console.log(`Computer choice: ${computerChoice}.`)
    }
}

playGame();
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

console.log(getComputerChoice());

function getHumanChoice () {
    return prompt("Make a choice:")
}

console.log(getHumanChoice());

let humanScore = 0;
let computerScore = 0;
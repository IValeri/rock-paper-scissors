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
let computerScore = 0;
let humanScore = 0;


function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3) + 1;
    if (computerChoice === 1){
        return "rock";
    }
    else if (computerChoice === 2) {
        return "paper";
    }
    else if (computerChoice === 3) {
        return "scissors";
    }
}
console.log(getComputerChoice());

function getHumanChoice() {
    const humanChoice = prompt("Type in your choice. Rock, Paper, or Scissors.");
    return humanChoice.toLowerCase();
}
console.log(getHumanChoice());
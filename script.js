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
/* function getHumanChoice() {
    return prompt("Type in your choice. Rock, Paper, or Scissors.");
}
console.log(getHumanChoice()); */
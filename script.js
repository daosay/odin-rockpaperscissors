let computerScore = 0;
let humanScore = 0;


function getComputerChoice() {
    const randomChoice = Math.floor(Math.random() * 3) + 1;
    if (randomChoice === 1){
        return "Rock";
    }
    else if (randomChoice === 2) {
        return "Paper";
    }
    else if (randomChoice === 3) {
        return "Scissors";
    }
}

function getHumanChoice() {
    const humanChoice = prompt("Type in your choice. Rock, Paper, or Scissors.");
    return humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
}

function playRound(computerChoice, humanChoice) {
    
    console.log(`Computer Choice = ${computerChoice}`);
    console.log(`Human Choice = ${humanChoice}`);

    switch (true) {
        case computerChoice === "Rock" && humanChoice === "Rock":
            console.log("Rock ties with Rock! Stalemate!");
            console.log(`Computer Score = ${computerScore}`);
            console.log(`Human Score = ${humanScore}`);
            break;

        case computerChoice === "Rock" && humanChoice === "Paper":
            console.log("Paper beats Rock! You Win!");
            console.log(`Computer Score = ${computerScore}`);
            console.log(`Human Score = ${++humanScore}`);
            break;    

        case computerChoice === "Rock" && humanChoice === "Scissors":
            console.log("Rock beats Scissors! You Lose!");
            console.log(`Computer Score = ${++computerScore}`);
            console.log(`Human Score = ${humanScore}`);
            break;

        case computerChoice === "Paper" && humanChoice === "Rock":
            console.log("Paper beats Rock! You Lose!");
            console.log(`Computer Score = ${++computerScore}`);
            console.log(`Human Score = ${humanScore}`);
            break;    

        case computerChoice === "Paper" && humanChoice === "Paper":
            console.log("Paper ties with Paper! Stalemate!");
            console.log(`Computer Score = ${computerScore}`);
            console.log(`Human Score = ${humanScore}`);
            break;

        case computerChoice === "Paper" && humanChoice === "Scissors":
            console.log("Scissors beats Paper! You Win!");
            console.log(`Computer Score = ${computerScore}`);
            console.log(`Human Score = ${++humanScore}`);
            break;

        case computerChoice === "Scissors" && humanChoice === "Rock":
            console.log("Rock beats Scissors! You Win!");
            console.log(`Computer Score = ${computerScore}`);
            console.log(`Human Score = ${++humanScore}`);
            break;

        case computerChoice === "Scissors" && humanChoice === "Paper":
            console.log("Scissors beats Paper! You Lose!");
            console.log(`Computer Score = ${++computerScore}`);
            console.log(`Human Score = ${humanScore}`);
            break;    

        case computerChoice === "Scissors" && humanChoice === "Scissors":
            console.log("Scissors ties with Scissors! Stalemate!");
            console.log(`Computer Score = ${computerScore}`);
            console.log(`Human Score = ${humanScore}`);
            break;    

        default:
            break;
    }

}

playRound(getComputerChoice(), getHumanChoice());
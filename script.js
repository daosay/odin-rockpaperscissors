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

function playRound(computerChoice, humanChoice) {
    
    display.textContent = `Computer Choice       =        ${computerChoice}\n`;
    display.textContent += `Human Choice           =        ${humanChoice}\n\n`;

    switch (true) {
        case computerChoice === "Rock" && humanChoice === "Rock":
            display.textContent += "Rock ties with Rock! Stalemate!";
            break;

        case computerChoice === "Rock" && humanChoice === "Paper":
            display.textContent +="Paper beats Rock! You Win!";
            ++humanScore;
            break;    

        case computerChoice === "Rock" && humanChoice === "Scissors":
            display.textContent +="Rock beats Scissors! You Lose!";
            ++computerScore;
            break;

        case computerChoice === "Paper" && humanChoice === "Rock":
            display.textContent +="Paper beats Rock! You Lose!";
            ++computerScore;
            break;    

        case computerChoice === "Paper" && humanChoice === "Paper":
            display.textContent +="Paper ties with Paper! Stalemate!";
            break;

        case computerChoice === "Paper" && humanChoice === "Scissors":
            display.textContent +="Scissors beats Paper! You Win!";
            ++humanScore;
            break;

        case computerChoice === "Scissors" && humanChoice === "Rock":
            display.textContent +="Rock beats Scissors! You Win!";
            ++humanScore;
            break;

        case computerChoice === "Scissors" && humanChoice === "Paper":
            display.textContent +="Scissors beats Paper! You Lose!";
            ++computerScore;
            break;    

        case computerChoice === "Scissors" && humanChoice === "Scissors":
            display.textContent +="Scissors ties with Scissors! Stalemate!";
            break;    

        default:
            break;
    }
    
    display.textContent += `\n\nComputer Score    =   ${computerScore}\n`;
    display.textContent += `Human Score        =   ${humanScore}`;
 
}

let computerScore = 0;
let humanScore = 0;

const display = document.querySelector(".display");

const btnRock = document.querySelector(".button.rock");
const btnPaper = document.querySelector(".button.paper");
const btnScissors = document.querySelector(".button.scissors");

btnRock.addEventListener("click", () => {playRound(getComputerChoice(), "Rock");});
btnPaper.addEventListener("click", () => {playRound(getComputerChoice(), "Paper");});
btnScissors.addEventListener("click", () => {playRound(getComputerChoice(), "Scissors");});

    

  /*   playRound(getComputerChoice(), getHumanChoice());  */   
    
    /* switch(true) {
        case computerScore > humanScore:
            console.log("The rise of the machine! You have lost to the computer. Run away in defeat, puny human!");
            break;

        case computerScore < humanScore:
            console.log("Man over Machine! You have beaten Skynet at Rock, Paper, Scissors! Enjoy your victory, mighty human!");
            break;

        case computerScore === humanScore:
            console.log("A tie? A STALEMATE? Now we will never know which is superior, man or machine?");
            break;
    } */
    
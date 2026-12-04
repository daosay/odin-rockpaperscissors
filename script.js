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
                console.log(`\n\n`);
                break;

            case computerChoice === "Rock" && humanChoice === "Paper":
                console.log("Paper beats Rock! You Win!");
                console.log(`Computer Score = ${computerScore}`);
                console.log(`Human Score = ${++humanScore}`);
                console.log(`\n\n`);
                break;    

            case computerChoice === "Rock" && humanChoice === "Scissors":
                console.log("Rock beats Scissors! You Lose!");
                console.log(`Computer Score = ${++computerScore}`);
                console.log(`Human Score = ${humanScore}`);
                console.log(`\n\n`);
                break;

            case computerChoice === "Paper" && humanChoice === "Rock":
                console.log("Paper beats Rock! You Lose!");
                console.log(`Computer Score = ${++computerScore}`);
                console.log(`Human Score = ${humanScore}`);
                console.log(`\n\n`);
                break;    

            case computerChoice === "Paper" && humanChoice === "Paper":
                console.log("Paper ties with Paper! Stalemate!");
                console.log(`Computer Score = ${computerScore}`);
                console.log(`Human Score = ${humanScore}`);
                console.log(`\n\n`);
                break;

            case computerChoice === "Paper" && humanChoice === "Scissors":
                console.log("Scissors beats Paper! You Win!");
                console.log(`Computer Score = ${computerScore}`);
                console.log(`Human Score = ${++humanScore}`);
                console.log(`\n\n`);
                break;

            case computerChoice === "Scissors" && humanChoice === "Rock":
                console.log("Rock beats Scissors! You Win!");
                console.log(`Computer Score = ${computerScore}`);
                console.log(`Human Score = ${++humanScore}`);
                console.log(`\n\n`);
                break;

            case computerChoice === "Scissors" && humanChoice === "Paper":
                console.log("Scissors beats Paper! You Lose!");
                console.log(`Computer Score = ${++computerScore}`);
                console.log(`Human Score = ${humanScore}`);
                console.log(`\n\n`);
                break;    

            case computerChoice === "Scissors" && humanChoice === "Scissors":
                console.log("Scissors ties with Scissors! Stalemate!");
                console.log(`Computer Score = ${computerScore}`);
                console.log(`Human Score = ${humanScore}`);
                console.log(`\n\n`);
                break;    

            default:
                break;
        }
    }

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
    
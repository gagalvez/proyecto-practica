function playGame() {
        let humanScore = 0;
        let computerScore = 0;

        function getComputerChoice() {
        let min = 1;
        let max = 3;
        let random = Math.floor(Math.random() * (max - min + 1)) + min;
        let computerChoice =
            random === 1 ? "paper" : random === 2 ? "rock" : "scissors";
        console.log("Computer choice:", computerChoice);
        return computerChoice;
        }

        function getHumanChoice() {
        let choice = prompt("Type Rock, Paper or Scissors").toLowerCase();
        if (choice === "rock" || choice === "paper" || choice === "scissors") {
            console.log("Your choice", choice);
            return choice;
        } else {
            console.log("Invalid choice, type Rock, Paper or Scissors");
            return getHumanChoice();
        }
        }

        function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            return "Tie";
        }
        if (
            (humanChoice === "rock" && computerChoice === "paper") ||
            (humanChoice === "paper" && computerChoice === "scissors") ||
            (humanChoice === "scissors" && computerChoice === "rock")
        ) {
            humanScore++;
            return "Human wins";
        }

        computerScore++;
        return "Computer wins";
        }

        for (let i = 0; i < 5; i++) {
            let human = getHumanChoice();
            let computer = getComputerChoice();
            let result = playRound(human, computer);

            console.log(result);
            console.log(
              "Score -> Human:",
              humanScore,
              "Computer:",
              computerScore
            );
        }
        
    };

playGame();


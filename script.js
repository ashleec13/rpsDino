let userName = prompt("Enter your name:");

let userDiv = document.getElementById("user-name");
userDiv.textContent = userName;

let resultDiv = document.getElementById("result");

roundNumber = 1;
userWins = 0;
computerWins = 0;

choices = ["rock", "paper", "scissors"];



function btnRock() {
    let computerChoice = choices[Math.floor(Math.random() * 3)];
    if (computerChoice === "scissors") {
        console.log("User wins this round!");
        userWins += 1;
        resultDiv.textContent = userName + " wins this round!";
    } else {
        console.log("Computer wins this round!");
        computerWins += 1;
        resultDiv.textContent = "Computer wins this round!";
    }
    updateScores();
}

function btnScissors() {
    let computerChoice = choices[Math.floor(Math.random() * 3)];
    if (computerChoice === "paper") {
        console.log("User wins this round!");
        userWins += 1;
        resultDiv.textContent = userName + " wins this round!";
    } else {
        console.log("Computer wins this round!");
        computerWins += 1;
        resultDiv.textContent = "Computer wins this round!";
    }
    updateScores();
}

function btnPaper() {
    let computerChoice = choices[Math.floor(Math.random() * 3)];
    if (computerChoice === "rock") {
        console.log("User wins this round!");
        userWins += 1;
        resultDiv.textContent = userName + " wins this round!";
    } else {
        console.log("Computer wins this round!");
        computerWins += 1;
        resultDiv.textContent = "Computer wins this round!";
    }
    updateScores();
}

function updateScores() {
    let userScoreDiv = document.getElementById("userScore");
    let computerScoreDiv = document.getElementById("computerScore");
    let roundDiv = document.getElementById("roundNumber");
    userScoreDiv.textContent = "User Score: " + userWins;
    computerScoreDiv.textContent = "Computer Score: " + computerWins;
    roundNumber += 1;
    roundDiv.textContent = "Round: " + roundNumber;
}


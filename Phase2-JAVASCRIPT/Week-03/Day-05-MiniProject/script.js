const choices = document.querySelectorAll(".choice");
let userSc = document.querySelector("#user");
let compSc = document.querySelector("#computer");
const newGame = document.querySelector("#newgame");
let msg = document.querySelector(".msg");
const originalText = msg.innerText;

// To show Computer choice.
let rockChoice = document.querySelector("#rock");
let paperChoice = document.querySelector("#paper");
let scissorChoice = document.querySelector("#scissor");

// Variables for Score-Board.
let userScore = 0;
let compScore = 0;

//Function to get Computer choice.
const getCompChoice = () => {
  let options = ["rock", "paper", "scissor"];
  let compChoice = options[Math.floor(Math.random() * 3)];
  return compChoice;
};

//Function for Draw_Game.
const drawGame = () => {
  msg.innerText = `Draw Game.Play Again`;
  msg.classList.remove("red");
  msg.classList.remove("green");
};

//Function to Show Winner.
const showWinner = (userWin, userChoice, compChoice) => {
  //To captilize choices.
  const userCapitalized =
    userChoice.charAt(0).toUpperCase() + userChoice.slice(1);
  const compCapitalized =
    compChoice.charAt(0).toUpperCase() + compChoice.slice(1);

  if (userWin) {
    msg.innerText = `You Won. Your ${userCapitalized} beats ${compCapitalized}`;
    msg.classList.add("green");
    ++userScore;
    userSc.innerText = `${userScore}`;
  } else {
    msg.innerText = `You Lose. ${compCapitalized} beats your ${userCapitalized}`;
    msg.classList.add("red");
    ++compScore;
    compSc.innerText = `${compScore}`;
  }
};

//Function to Play the Game.
const playGame = (userChoice) => {
  let compChoice = getCompChoice();

  //To show Computer Choice.
  if (userChoice != compChoice) {
    if (compChoice === "rock") {
      rockChoice.classList.add("selection");
      setTimeout(() => {
        rockChoice.classList.remove("selection");
      }, 2000);
    } else if (compChoice === "paper") {
      paperChoice.classList.add("selection");
      setTimeout(() => {
        paperChoice.classList.remove("selection");
      }, 2000);
    } else if (compChoice === "scissor") {
      scissorChoice.classList.add("selection");
      setTimeout(() => {
        scissorChoice.classList.remove("selection");
      }, 2000);
    }
  }

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissor" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

//Function to get userChoice.
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

newGame.addEventListener("click", () => {
  let userScore = 0;
  let compScore = 0;
  userSc.innerText = `${userScore}`;
  compSc.innerText = `${compScore}`;
  msg.innerText = originalText;
  msg.classList.remove("red");
  msg.classList.remove("green");
});

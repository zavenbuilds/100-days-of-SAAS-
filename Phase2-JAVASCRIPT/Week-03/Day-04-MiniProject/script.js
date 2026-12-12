// Accessing all buttons.
let boxes = document.querySelectorAll(".box");
let restart = document.querySelector("#restart");
let newGame = document.querySelector("#new-game");
let msg = document.querySelector(".winner-msg");
let playerO = document.querySelector(".counterO");
let playerX = document.querySelector(".counterX");

// All Possible Win Patterns respect to the buttons index.
let winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

//Turn variable
let turnO = true;

//Counter Variables for Score Counter.
let countO = 0;
let countX = 0;

//Click Action on Boxes/buttons
let i = 0;
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      box.classList.add("blue");
      box.classList.remove("red");
      turnO = false;
    } else {
      box.innerText = "X";
      box.classList.add("red");
      box.classList.remove("blue");
      turnO = true;
    }
    box.disabled = true;
    i++;
    checkWinner();
  });
});

//Function to disable all buttons
const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

//Function to show winner message.
const showWinner = (winner) => {
  msg.innerText = `${winner} WINNER`;
  msg.classList.add("show");
  disableBoxes();
};

//Function to show Draw Message.
const drawGame = () => {
  msg.innerText = `XO DRAW`;
  msg.classList.add("show");
  disableBoxes();
};

// Function to check the winner.
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        if (pos1Val === "X") {
          ++countX;
        } else {
          ++countO;
        }
        playerO.innerText = `${countO}`;
        playerX.innerText = `${countX}`;
      }
    }
    if (i === 9 && pos1Val != pos2Val && pos2Val != pos3Val) {
      drawGame();
    }
  }
};

console.log(countO);
console.log(countX);
//Score Counter.

// To Restart the Game.
//Function to enable all buttons
const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const restartGame = () => {
  turnO = true;
  i = 0;
  enableBoxes();
  msg.classList.remove("show");
};

restart.addEventListener("click", restartGame);

//New Game.
const newgame = () => {
  turnO = true;
  i = 0;
  enableBoxes();
  msg.classList.remove("show");
  countO = 0;
  countX = 0;
  playerO.innerText = `${countO}`;
  playerX.innerText = `${countX}`;
};

newGame.addEventListener("click", newgame);

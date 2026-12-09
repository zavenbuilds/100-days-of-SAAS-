// Accessing all buttons.
let boxes = document.querySelectorAll(".box");
let restart = document.querySelector("#restart");

//Turn variable
let turnO = true;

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

//Click Action on Boxes/buttons
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("Box was Clicked");
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
  });
});

// Events In JS
console.log("Today I am learning Events");

// 01 - Writng Events in Normal Way.
//02 - event object - it is a special object that has information aboout event
let button = document.querySelector("#btn-1");
console.log(button);

button.onclick = (e) => {
  console.log("button is clicked");
  console.log(e);
  console.log(e.type); //click
  console.log(e.target); //button#btn-1
  console.log(e.clientX); //position according to  browser viewport
};

// 02 - addEventListener method - mostly used
let themeButton = document.querySelector("#theme-btn");

themeButton.addEventListener("click", () => {
  console.log("Theme Mode Activated -1 ");
});

themeButton.addEventListener("click", () => {
  console.log("Theme Mode Activated -2 ");
});

const event3 = () => {
  console.log("Theme Mode Activated -3 ");
};
themeButton.addEventListener("click", event3);

themeButton.addEventListener("click", () => {
  console.log("Theme Mode Activated -4 ");
});

// 03 remove add listener - the callback reference should be same to remove.
themeButton.removeEventListener("click", event3);

// Practice Set 01
let modeBtn = document.querySelector("#mode");
let currMode = "light";

modeBtn.addEventListener("click", () => {
  if (currMode === "light") {
    currMode = "dark";
    document.querySelector("body").style.backgroundColor = "black";
  } else {
    currMode = "light";
    document.querySelector("body").style.backgroundColor = "white";
  }
  console.log(currMode);
});

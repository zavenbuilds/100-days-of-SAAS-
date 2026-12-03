let button = document.querySelector("button");
let body = document.querySelector("body");
let currMode = "light";

button.addEventListener("click", () => {
  if (currMode === "light") {
    currMode = "dark";
    body.classList.add("dark-mode");
    body.classList.remove("light-mode");
    button.classList.add("dark-mode");
    button.classList.remove("light-mode");
  } else {
    currMode = "light";
    body.classList.add("light-mode");
    body.classList.remove("dark-mode");
    button.classList.add("light-mode");
    button.classList.remove("dark-mode");
  }
  console.log(currMode);
});

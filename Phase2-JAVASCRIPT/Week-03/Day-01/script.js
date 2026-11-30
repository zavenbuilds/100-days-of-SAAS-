// Dom Manuplation:
// Methods to access the attributes.

// 01 - getAttribute to get attribute value.
let heading = document.querySelector("h1");
console.log(heading.getAttribute("id"));

let para = document.querySelector("p");
console.log(para.getAttribute("id"));

// 02 - setAttribut: to set the Attribute value.
let mainHead = document.querySelector("h1");
mainHead.setAttribute("class", "headings");

console.log(mainHead.getAttribute("class"));

// 03 - node.style to change the style of an node.
let div = document.querySelector("div");
div.style.backgroundColor = "pink";
div.style.color = "black";
div.style.padding = "50px";
div.style.marginBottom = "10px";

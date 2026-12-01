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

// Methods to insert Elements using JS.

// 01 - node.append(el) - adds element at the end of node(inside)
let header = document.querySelector("header"); // 01 - access the node.

let el = document.createElement("button"); // 02 - Create the element.
el.innerText = "Click Me!";
el.style.padding = "4px 8px";
el.style.backgroundColor = "black";
el.style.color = "white";
el.style.placeContent = "Center";
el.style.borderRadius = "8px";
el.style.border = "none";

header.append(el); // 03 - add the element in the node.

// 02 - node.prepend(el) - adds element at the start of the node(inside)
let main = document.querySelector("main"); // 01 - Access the node.

let newPara = document.createElement("p"); // 02 - create the element.
newPara.innerText =
  "This Paragraph is created and added throught the JavaScript.I am learning MOD in JS";

main.prepend(newPara);

// 03 - node.befor(el) - adds element befor the node(outside)
let heroHeading = document.querySelector("#hero-hd"); // 01 - access the node.

let element = document.createElement("h1");
element.setAttribute("id", "new-heading");
element.innerHTML = "<i>This is a new heading</i>";

heroHeading.before(element);

// 04 - node.after(el) - adds element after the node(outside)
let myButton = document.querySelector("#my-btn");

let myPara = document.createElement("p");
myPara.innerText = "This is a new Paragraph created and added through JS";

myButton.after(myPara);

// 05 - node.remove(el) - remove the node.
let remove = document.querySelector("#remove");
remove.remove();

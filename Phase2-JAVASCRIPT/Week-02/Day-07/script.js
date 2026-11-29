//DOM is a method to accesss the html code in js , to make dinamically changes in the webpage.

console.log(window); //Show me the value
console.dir(document); // Show me the objects properties.

//DOM MANUPLATION.
// Methods to access elements in JS

// 01 - Seleting by there id.
let mainHeading = document.getElementById("hd1");
console.log(mainHeading);
console.dir(mainHeading);

// 02 - Seleting by there classes.
let myClass = document.getElementsByClassName("headings");
console.log(myClass);
console.dir(myClass);

// 03 - Seleting by there tag names.
let myTag = document.getElementsByTagName("p");
console.log(myTag);
console.dir(myTag);

// 04 - Query Selector. (Most used method.)
let firstClass = document.querySelector(".headings"); //returns first element.
console.log(firstClass);
console.dir(firstClass);

let allClasses = document.querySelectorAll(".headings");
console.dir(allClasses);

// Methods to check and changes values of elements in JS.

// 01 - tagName is used to access element tag name. It is read only.
let firstPara = document.querySelector("#hd1");
console.log(firstPara.tagName);

// to access the children of an elements.firstchild, lastchild,children[0]etc.
let header = document.querySelector("header");
console.dir(header.children);

// 02 - innerText: returns the text content of the elements and its children.
let firstDiv = document.querySelector("div");
console.dir(firstDiv.innerText);

// 03 - innerHTML: returns the plain text or html contents of the elements.
let theDiv = document.querySelector("div");
console.dir(theDiv.innerHTML);

theDiv.innerHTML = "<div>These are not my fav Series</div>";
console.dir(theDiv.innerHTML);

// 04 - textContent: returns textual content even it is hidden.
let hiddenHd = document.querySelector("#hidden");
console.dir(hiddenHd.textContent);
console.log(hiddenHd.innerText);

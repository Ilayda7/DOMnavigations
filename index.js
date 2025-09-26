// DOM Navigation = The process of navigating through the structure
//                  of an HTML document using JS.

// .firstElementChild
// .lastElementChild
// .nextElementSibling
// .previousElementSibling
// .parentElement
// .children


// --------- .firstElementChild ---------
/*
const element = document.getElementById("fruits");
const firstChild = element.firstElementChild;
firstChild.style.backgroundColor = "yellow";

const ulElements = document.querySelectorAll("ul");

ulElements.forEach(ulElement => {
    const firstChild = ulElement.firstElementChild;
    firstChild.style.backgroundColor = "pink";
})
    */


// --------- .lastElementChild ---------
/*
const element = document.getElementById("desserts");
const lastChild = element.lastElementChild;
lastChild.style.backgroundColor = "pink";


const ulElements = document.querySelectorAll("ul");
ulElements.forEach(ulElements => {
    const lastChild = ulElements.lastElementChild;
    lastChild.style.backgroundColor = "yellow";
})
    */


// --------- .nextElementSibling ---------
/*
const element = document.getElementById("vegetables");
const nextSibling = element.nextElementSibling;
nextSibling.style.backgroundColor = "yellow";
*/


// --------- .previousElementSibling ---------
/*
const element = document.getElementById("banana");
const prevSibling = element.previousElementSibling;
prevSibling.style.backgroundColor = "pink";
*/


// --------- .parentElement ---------
/*
const element = document.getElementById("ice cream");
const parent = element.parentElement;
parent.style.backgroundColor = "pink";
*/


// --------- .children ---------

const element = document.getElementById("fruits");
const children = element.children;

Array.from(children).forEach(child => {             //all childs goes pink
    child.style.backgroundColor = "pink";
})

children[2].style.backgroundColor = "pink";     //third one goes pink
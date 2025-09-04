"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Let make some elements and give it style. 
// Normal way
const root = document.getElementById('root');
// Create h1 element
const header1 = document.createElement('h1');
header1.innerText = "Hello Coder Army";
header1.style.backgroundColor = "blue";
header1.style.color = "white";
header1.style.fontSize = "30px";
root === null || root === void 0 ? void 0 : root.append(header1); // this format in ts
// Create h2 element 
const header2 = document.createElement('h2');
header2.innerText = "My name is Mohammad Umar";
header2.style.color = 'white';
header2.style.backgroundColor = 'orange';
header2.style.fontSize = '20px';
root === null || root === void 0 ? void 0 : root.append(header2);
/* Problem: If we want to create number of elements, then we have to write
same above code again which consumes alot effort + time + space.
So, we don't follow this traditional way */
// Way 02: Using a function: Check index2.js file

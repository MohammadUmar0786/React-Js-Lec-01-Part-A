"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Let take a obj: react_name & a fn inside it:
const React = {
    CreateElement: function (tag, childern, styles) {
        const element = document.createElement(tag);
        element.innerText = childern;
        // Iterate styles obj: using for in loop
        for (let key in styles) {
            element.style[key] = styles[key]; // element.style.properties = propertiesValues
        }
        return element;
    }
};
const element1 = React.CreateElement('h1', "Hello coder army", { fontsize: "30px", color: "white", backgroundColor: "blue" });
const element2 = React.CreateElement('h2', "My name is Mohammad Umar", { fontsize: "25px", color: "white", backgroundColor: "red" });
// Append root div
//const root = document.getElementById('root');
//root?.append(element1); // ? => optional chanining 
//root?.append(element2);
// Same above DOM manipulation work done using ReactDOM obj & render fn
const ReactDOM = {
    render: function (element, root) {
        root.append(element);
    }
};
const root = document.getElementById('root');
ReactDOM.render(element1, root);
ReactDOM.render(element2, root);

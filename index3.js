"use strict";
// Same functions from index2.ts
const React = {
    CreateElement: function (tag, children, styles) {
        const element = document.createElement(tag);
        if (typeof children === 'object') {
            for (let value of children) {
                element.append(value); // value => li children values
            }
        }
        else
            element.innerText = children;
        // Iterate styles obj: using for in loop
        for (let key in styles) {
            element.style[key] = styles[key]; // element.style.properties = propertiesValues
        }
        return element;
    }
};
const ReactDOM = {
    render: function (element, root) {
        root.append(element);
    }
};
// li elements forunordered list
const li1 = React.CreateElement('li', "HTML", {});
const li2 = React.CreateElement('li', "CSS", {});
const li3 = React.CreateElement('li', "JS", {});
// Unordered list
const Ul = React.CreateElement('ul', [li1, li2, li3], { fontsize: "30px", color: "white", backgroundColor: "blue" });
const root = document.getElementById('root');
ReactDOM.render(Ul, root);

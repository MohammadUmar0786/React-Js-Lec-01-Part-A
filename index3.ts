// Same functions used from "index2.ts" file
// Let's create unordered list:

const React = {
    CreateElement:function(tag:string,children:any,styles:{[key:string]:string}){ 
        const element = document.createElement(tag);

        if(typeof children === 'object'){
            // typeof children === 'object' means array (as array is also an obj)
            for(let value of children){
                element.append(value); // value => li children values
            }
        }
        else
        element.innerText = children;
        
        // Iterate styles obj: using for in loop
        for(let key in styles){
            (element.style as any) [key] = styles[key]; // element.style.properties = propertiesValues
        }     
        return element;
    }
}

const ReactDOM = {
    render: function(element:unknown,root:any){
        root.append(element);
    }
}

// li elements forunordered list
const li1 = React.CreateElement('li',"HTML",{}); //{} => means no style given here
const li2 = React.CreateElement('li',"CSS",{});
const li3 = React.CreateElement('li',"JS",{});

// Unordered list
const Ul = React.CreateElement('ul',[li1,li2,li3],{fontsize:"30px", color:"white",backgroundColor:"blue"});

// Append (DOM manipulation --> Changges in html file)
const root = document.getElementById('root');
ReactDOM.render(Ul,root);



<!--React -->
<!-- Lec 01 (Part-01) -->
=> React is library of js
=> The work which we can done in react, all we can done in js also as react is it's library

<!-- Advantages of React -->
1. We can write less code in react in compare to js, means that same number of lines of code that we write in js that code we can write in few lines in compare to js.
2. More optimize in compare to js.

=> Let's understand how to make react first rather than how to work in react.
=> Means, we will create our react in this lec

<!-- First Lec -->
=> Rather than creating each elements again & again which makes code more complex, will use a obj & fn inside it. Like below ts code which is more optimized:

=> Let take a obj: react_name & a fn inside it:
# Ts code:

// Let take a obj: react_name & a fn inside it:
const React = {
    CreateElement:function(tag:string,childern:string,styles:{[key:string]:string}){ 
        const element = document.createElement(tag);
        element.innerText = childern;
        
        // Iterate styles obj: using for in loop
        for(let key in styles){
            (element.style as any) [key] = styles[key]; // element.style.properties = propertiesValues
        }     
        return element;
    }
}

const element1 = React.CreateElement('h1',"Hello coder army",{fontsize:"30px", color:"white",backgroundColor:"blue"});
const element2 = React.CreateElement('h2',"My name is Mohammad Umar",{});

// Append root div

const root = document.getElementById('root');
root?.append(element1); // ? => optional chanining 
root?.append(element2);

<!--Let's understand above ts code -->
=> We have used a obj name react where we are using a fn as value and it's name as key => CreateElement:Function.
=> In function we are using 3 parameter which are important to create any element: tag name, children as innerText & styles.
=> Creating element and given innertext is okay, it's clearly understandable
=> But, for style we have to pass all values in a obj while calling the function.
=> here obj is "styles" which is argument also.
=> will ue for in loop to iterate value one by one for each elements. like this:

  for(let key in styles){
            (element.style as any) [key] = styles[key]; // element.style.properties = propertiesValues
        }     
        return element;

=> But here is a problem of type in ts, not is js.
=> Probelem is that we have to mention type of that styles argument & their values types also. like this:-

  styles:{[key:string]:string} => this line means that this styles is our obje & key and value pair of this styles obj will be of string.
  => In js no need for these type, it's work smoothly.

  Similary we have to mention any type to of element.style like this:
    (element.style as any) [key] = styles[key];

   In js this line is like normal : element.style[key]=styles[key],
   means => element.style.property = property.
   => Can't write like styles.key as key is js variable and it can only accessible here using []
   here, [key] will give => property like color, and styles[key] = white,blue. colour value give by this line.

   Now. one last line which will give us doubt is:

   => root?.append(element1); => Ts uses this ? optional chaining by default
   bcoz it's possible that root.append() can give undefined or null values also. Therefore it will handle that sitauation smoothly rather than givng error it will not call append.
   => Hence this ? line converts js code into more complex code as js not understand ?, so, it will convert that ts code like:-
   # root === null || root === void 0 ? void 0 : root.append(element1);


<!--Optional chainning in js-->

# root === null || root === void 0 ? void 0 : root.append(element1);

Here’s that above line, let's decod and understand it step-by-step:

Condition check:
root === null || root === void 0
– This asks: “Is root either null or undefined?” (void 0 is a guaranteed way to produce undefined.)

If the condition is true:
Return void 0 (i.e., undefined) and do not call anything.
Effect: nothing happens.

If the condition is false:
Call root.append(element1).

Overall meaning:
“Only call append if root is not null or undefined.”
This is exactly what modern JS’ optional chaining does.

<!-- Rendering -->
=> Rendering means DOM manipulation, which means jab apne index.html m hum kuch changes krenge, means render hoga fhir se changes k baad html file.
=> So, yha apna DOM manipulation kr rhe h yhe:- root.append(----), 
means yhi line of code hi to apne html file m chnages kr rhe h.
=> means hum apne html DOM tree m changes kr rhe h as yhe new nodes (Elements) append krke apne html DOM tree mein. 

=> Ab me chaata hu yhe DOM manipulation wala kaam me kudh se na kru, so iske liye let apne ek obj bnate h "ReactDOM" aur usme fn bna denge ek render jo apna yhe DOM manupulation wala kaam krke dega apne ko.
 
const ReactDOM = {
    render: function(element, root) {
        root.append(element);
    }
};
const root = document.getElementById('root');
ReactDOM.render(element1, root);
ReactDOM.render(element2, root);

=> This React is object & React DOM is also object in our example, but "React" js library also work same as these example. 

<!-- Conclusion --> (Very Important)
# => Hence, we can say "React" js library is also a Object"
=> Only name is js library, but it's actually is also a object.

<!--Unordered list creation -->
=> Now, let create unordered list in same way.
=> This will be some more complex task here, let;s understand.

<!-- Final conclusion from this lec -->

=> Hence,we can say real "React" is also a object and in react library these types of cases which we have covered in above examples are written in same way to handles the tasks, like these "CreateElement" & "render" functions in objects.
=> So, iss same way me react librray m alag alag cases ko handle krne k liye objects k andar fn bne hue h. So, that hum directly unko use kr skhe. yhi toh "React" h, iss ejada aur kuch nhi h react. same way me react kaam krti h.
=> Hum khe skte h humne kudh ki hi libraray bnayi aaj same as react, but just handling 2 examples cases. In react there are multiple such cases which can directly handled by tsuch funtions.
=> That's why we have named our obj as "React" in example which looks like same real "React". where in this obj al fn are written to handle such cases.
=. So, ab ha to me kudh se library bnau apni same way m function likh kr alag alag cases k liye yha fhir me bni bnai library use kr lu jha kisi n phele se hi mere liye saara code likh kr rkha h.
=> Ab bas hume unn fn ko call krna h jo bne hue h, itna code kudh se nhi likhna padega.
=> Yhe react library facebook k developer n bnayi h, jisko hum use krenge.
=> Facebook, insta, netflix yhe sab react use kr rhe h.
=> Hence yhe itna bda code na likhn pde isliye react library h apne pass.
=> Basically yhe js hi h kyunki code to js m hi likha h, bas isko hum short way m use kr skte h.
=> Same hum apni library bna skte h apne cases daal skte aur launch kr do fhir.
=> bas name change kr lo obj yha fn k aur apna kuch nya naam de do, jese React obj ki jgh Umar obj naam daal do same funtionalty pr yha aur new functionalty add kr lo.
=> React bas developers ki life ko easy krne k liye h.


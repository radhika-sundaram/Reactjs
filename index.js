import React from 'react';
import ReactDOM from 'react-dom/client';

/*const App=()=>{return(
  <h1>Welcome to the React Session</h1>
)}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<App/>)*/


//Dynamic Rendering

/*const Sample = () => {
  const name = "radhi";
  const age = 35;
  return (
    <div>
      <h1>Hello {name}</h1>
      <p>Your Age is: {age}</p>
      <p>Today Date is: {new Date().toLocaleDateString()}</p>
    </div>
  );
};

const r1 = ReactDOM.createRoot(document.getElementById('root'));
r1.render(<Sample />);*/

//Using Login Page

/*const Login= ()=>{
  return(
    <>
    <form>
    <label>User Name</label>
    <input type="text"/>
    <label>Password</label>
    <input type="text"/>
    <input type="submit" value="Login"/>
    </form>
    </>
  );
};
const r1 = ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Login/>)*/

//without JSX

/*const myelem1 = React.createElement("h1",null,"welcome");
const myelem2 = React.createElement("p",null,"This is a paragraph");
const r1 = ReactDOM . createRoot(document.getElementById("root"));
r1.render(React.createElement("div",null,myelem1,myelem2));*/

//React List

/*const MyElem = () => {
  return (
    <div>
      <h1>My List</h1>

      <ul>
        <li>list-1</li>
        <li>list-2</li>
        <li>list-3</li>
      </ul>

      <ol>
        <li>list-1</li>
        <li>list-2</li>
        <li>list-3</li>
      </ol>
    </div>
  );
};

const r1=ReactDOM.createRoot(document.getElementById("root"))
r1.render(<MyElem/>)*/

//Conditional Rendering

/* const x = 20;
let text="";
if(x>10)
  {
    text = "X is greater than 10"

}
else{
  text ="X is less than 10"
}
const MyElem=()=>{
  return(
    <div>
      <h1>{text}</h1>
    </div>
  );
};
const r1=ReactDOM.createRoot(document.getElementById("root"))
r1.render(<MyElem/>)*/

//Else-if Ladder
 
/*

const x = 10;
let text = "";

if (x > 10) 
  {
  text = "X is greater than 10";
} 
else if (x === 10) 
  {
  text = "X is equal to 10";
} 
else 
  {
  text = "X is less than 10";
}

const MyElem = () => {
  return (
    <div>
      <h1>{text}</h1>
    </div>
  );
};

const r1 = ReactDOM.createRoot(document.getElementById("root"));
r1.render(<MyElem />);
*/



//nested-if statement
/*
const x = 10;
let text = "";

if (x >= 10) {
  if (x > 10) {
    text = "X is greater than 10";
  } else {
    text = "X is equal to 10";
  }
} else {
  text = "X is less than 10";
}

const MyElem = () => {
  return (
    <div>
      <h1>{text}</h1>
    </div>
  );
};

const r1 = ReactDOM.createRoot(document.getElementById("root"));
r1.render(<MyElem />);
*/


//Switch Statement

/*
const x = 10;
let text = "";

switch (true) {
  case (x > 10):
    text = "X is greater than 10";
    break;

  case (x === 10):
    text = "X is equal to 10";
    break;

  default:
    text = "X is less than 10";
}

const MyElem = () => {
  return (
    <div>
      <h1>{text}</h1>
    </div>
  );
};

const r1 = ReactDOM.createRoot(document.getElementById("root"));
r1.render(<MyElem />);
*/


/*function Sample()
{
  return (
    <div>
      <h1>This is Function Component</h1>;
    </div>
  );
};
const r1 =ReactDOM.createRoot(document.getElementById("root"));
r1.render(<Sample/>)*/



/*function Sample() {
  const name = "Yazhl";
  return (
    <div style={{ textAlign: 'center', backgroundColor: 'yellow' }}>
      <h1>This is Function Component: {name}</h1>
    </div>
  );
}

const r1 = ReactDOM.createRoot(document.getElementById("root"));
r1.render(<Sample />);*/

      
import React from "react";
import ReactDOM from "react-dom/client";

// create a heading element using React
const headingTag = React.createElement(
  "h1",
  {
    id: "heading",
  },
  "Namaste React H1",
);

// JSX
//* 1.
// const jsxHeading = <h1 id="heading">Namaste React using JSX</h1>;

//* 2.
// const jsxHeading = <h1 className="heading">Namaste React using JSX</h1>;

//* 3.
const jsxHeading = (
  <h1 className="heading" tabIndex="5">
    Namaste React using JSX
  </h1>
);

//? Functional Components
//* Name it with capital letter
const HeadingComponent = () => {
  return <h1 className="heading">Namaster react functional component</h1>;
};

//* 2nd component -> returns a div that has a h1 in it
const HeadingComponent2 = () => (
  <div id="container">
    <h1 className="heading">Namaster react functional component 2</h1>
  </div>
);

//* creating a react element
const heading = HeadingComponent2();

const Title = () => (
  <h1 className="head" tabIndex="5">
    Namaste Title Component
  </h1>
);

//* 3rd component -> returns a div that holds the title component
const HeadingComponent3 = () => (
  <div id="container">
    <Title />
    <h1 className="heading">Namaster react functional component 3</h1>
  </div>
);

//* render using both ways

console.log(headingTag);
console.log(jsxHeading);
// console.log(combined);

//* JS inside JSX

const num = 100;

const BodyComponet = () => (
  <div id="container">
    <h2> Number : {num + 200}</h2>
    <h1 className="body">Namaste REACT body</h1>
  </div>
);

//* ADDing React element inside components ,
//* react elements are just objects, hence can be injected inside functional components
const BodyComponet2 = () => (
  <div id="container">
    {jsxHeading}
    <h1 className="body">Namaste REACT body</h1>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(heading);
root.render(<BodyComponet2 />);

import React from "react";
import ReactDOM from "react-dom/client";

// create a heading element
const headingTag = React.createElement(
  "h1",
  {
    id: "heading",
  },
  "Hello World from React lib",
);

// created a root for react. Everything we render we will render inside this root
const root = ReactDOM.createRoot(document.getElementById("root"));
// Grabbing the div tag from HTML. this is our root, we will render everything inside that "div" tag

// added the headingTag inside the roo to render it
root.render(headingTag);

/**
 *
 * <div id="parent">
 *      <div id="child">
 *          <h1></h1>
 *      </div>
 * </div>
 */

const heading = React.createElement(
  "h1",
  {
    id: "heading",
  },
  "This is 3rd child - heading",
);
const heading2 = React.createElement(
  "h2",
  {
    id: "heading-two",
  },
  "This is 4th child - heading",
);
const childDiv = React.createElement(
  "div",
  {
    id: "child",
  },
  [heading, heading2],
);
const parentDiv = React.createElement(
  "div",
  {
    id: "parent",
  },
  childDiv,
);

root.render(parentDiv);

/**
 *
 * <div id="parent">
 *      <div id="child1">
 *          <h1>Heading 1</h1>
 *          <h2>Heading 2</h1>
 *      </div>
 *      <div id="child2">
 *          <h1>Heading 1</h1>
 *          <h2>Heading 2</h1>
 *      </div>
 * </div>
 */

const parent = React.createElement(
  "div",
  {
    id: "parent",
  },
  [
    React.createElement(
      "div",
      {
        id: "child1",
      },
      [
        React.createElement("h1", {}, "Heading 1"),
        React.createElement("h2", {}, "Heading 2"),
      ],
    ),
    React.createElement(
      "div",
      {
        id: "child2",
      },
      [
        React.createElement("h1", {}, "Heading 1"),
        React.createElement("h2", {}, "Heading 2"),
      ],
    ),
  ],
);

root.render(parent);

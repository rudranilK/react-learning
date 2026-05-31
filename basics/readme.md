### index.html

- Created an html file and added elements with vanilla JS to it.
- Added a h1 tag in it through DOM
- Added description/Content of that h1 tag

---

### react-embedded.html

- Created an html file and added 2 script tags which are CDN links of react project e.g. React, ReactDOM.
- inside a 3rd script tag wrote react code
  - created a Div element to refer to for the HTML document
  - created a h1 tag in with React

    ```
    const headingTag = React.createElement( "h1", {}, "Hello World from React lib");
    ```

  - created a root element that referrences the DIV element from the HTML doc

    ```
    const root = ReactDOM.createRoot(document.getElementById("root"));
    ```

  - rendered the h1 tag inside the root. ( append/ attach )
    ```
    root.render(headingTag);
    ```

---

### react-seggrigated.html

- Created an html file and added 2 script tags which are CDN links of react project e.g. React, ReactDOM.
- Seperate React code inside app.js
- add the js code inside the script tag with src attribute
- add attributes in your tags e.g.
  ```
  const headingTag = React.createElement(
    "h1",
    {
        id: "heading",  // attributes go here
    },
    "Hello World from React lib",
  );
  ```
- added css to it as well with
  - react-seggrigated.html

  ```
    <head>
        <link rel="stylesheet" href="./index.css" />
    </head>
  ```

  - index.css

  ```
  #heading {
    color: tomato;
  }
  ```

  - app.js

  ```
  const headingTag = React.createElement(
    "h1",
    {
        id: "heading",      // The attribute we refer in css file
    },
    "Hello World from React lib",
  );
  ```

---

Create a React Component

```
 <div id="parent">
      <div id="child">
          <h1></h1>
      </div>
 </div>
```

app.js

```
  const parentDiv = React.createElement(
      "div",
      {
          id: "parent",
      },
      React.createElement(         //* Nested div inside
          "div",
          {
              id: "child",
          },
          React.createElement(     //* Nested h1 inside
              "h1",
              {
                  id: "heading",
              },
              "This is 3rd child - heading",
          ),
      ),
  );

  root.render(parentDiv);
```

create Siblings :

```
 <div id="parent">
      <div id="child">
          <h1></h1>
          <h2></h2>
      </div>
 </div>
```

app.js

```
  const parentDiv = React.createElement(
      "div",
      {
          id: "parent",
      },
      React.createElement(         //* Nested div inside
            "div",
            {
                id: "child",
            },
            [
                React.createElement(     //* 1st Nested h1 inside
                    "h1",
                    {
                        id: "heading",
                    },
                    "This is 3rd child - heading",
                ),
                React.createElement(     //* 2nd Nested sibling h1 inside
                    "h1",
                    {
                        id: "heading2",
                    },
                    "This is 4th child - heading",
                ),
            ]
      ),
  );

  root.render(parentDiv);
```

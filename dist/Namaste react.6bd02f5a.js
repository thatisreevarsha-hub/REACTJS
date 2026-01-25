/**
 * <div id = parent
 *       <div id = child
 *              <h1> i am h1 tag </h1>
 *        </div>
 * </div>
 */ const parent = React.createElement("div", {
    id: "parent"
}, React.createElement("div", {
    id: "child"
}, React.createElement("h1", {}, "i am h1 tag")));
const parent2 = React.createElement("div", {
    id: "parent"
}, React.createElement("div", {
    id: "child"
}, [
    React.createElement("h1", {}, "i am h1 tag"),
    React.createElement("h2", {}, "i am varsha")
]));
const parent3 = React.createElement("div", {
    id: "parent"
}, [
    React.createElement("div", {
        id: "child"
    }, [
        React.createElement("h1", {}, "i am h1 tag"),
        React.createElement("h2", {}, "i am varsha")
    ]),
    React.createElement("div", {
        id: "child"
    }, [
        React.createElement("h1", {}, "i am h1 tag"),
        React.createElement("h2", {}, "i am varsha")
    ])
]);
const heading = React.createElement("h1", {
    id: "heading"
}, "hello world i am feeling!");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent3);

//# sourceMappingURL=Namaste react.6bd02f5a.js.map

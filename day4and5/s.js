const box = document.getElementById("box");
const output = document.getElementById("output");

box.addEventListener("input", () => {

    console.log("input event fired");

    output.innerHTML +=
        "<p>Input Event Fired</p>";
});

box.addEventListener("change", () => {

    console.log("change event fired");

    output.innerHTML +=
        "<p>Change Event Fired</p>";
});
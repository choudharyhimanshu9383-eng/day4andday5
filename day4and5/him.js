const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");

list.addEventListener("click", function (e) {

    if (e.target.tagName === "LI") {
        console.log("Clicked:", e.target.textContent);
    }

});

addBtn.addEventListener("click", function () {

    const li = document.createElement("li");

    li.textContent =
        "New Item " +
        (list.children.length + 1);

    list.appendChild(li);

});
const list =
document.getElementById("list");

let items =
JSON.parse(
    localStorage.getItem("items")
) || [
    "Apple",
    "Mango",
    "Banana",
    "Orange"
];

function render() {

    list.innerHTML = "";

    items.forEach(item => {

        const li =
        document.createElement("li");

        li.textContent = item;

        li.draggable = true;

        li.dataset.value = item;

        list.appendChild(li);
    });

    addEvents();
}

let draggedItem = null;

function addEvents() {

    const allItems =
    document.querySelectorAll("li");

    allItems.forEach(li => {

        li.addEventListener(
            "dragstart",
            () => {

                draggedItem = li;
            }
        );

        li.addEventListener(
            "dragover",
            (e) => {

                e.preventDefault();
            }
        );

        li.addEventListener(
            "drop",
            () => {

                const from =
                items.indexOf(
                    draggedItem.dataset.value
                );

                const to =
                items.indexOf(
                    li.dataset.value
                );

                const temp =
                items[from];

                items[from] =
                items[to];

                items[to] =
                temp;

                localStorage.setItem(
                    "items",
                    JSON.stringify(items)
                );

                render();
            }
        );
    });
}

render();
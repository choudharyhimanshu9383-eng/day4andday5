const container = document.getElementById("container");
const spacer = document.getElementById("spacer");

const totalItems = 10000;
const itemHeight = 30;

spacer.style.height = `${totalItems * itemHeight}px`;

function render() {

    const scrollTop = container.scrollTop;

    const start = Math.floor(scrollTop / itemHeight);

    const visibleCount =
        Math.ceil(container.clientHeight / itemHeight) + 5;

    const end = start + visibleCount;

    spacer.innerHTML = "";

    for(let i=start; i<end && i<totalItems; i++){

        const div = document.createElement("div");

        div.className = "item";
        div.style.top = `${i * itemHeight}px`;

        div.textContent = `Item ${i + 1}`;

        spacer.appendChild(div);
    }
}

container.addEventListener("scroll", render);

render();
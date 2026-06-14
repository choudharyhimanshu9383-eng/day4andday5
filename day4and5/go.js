const paragraph =
    document.querySelector("#message");

const button =
    document.querySelector("#changeBtn");

button.addEventListener("click", () => {

    paragraph.textContent =
        "Text Changed Successfully!";

    paragraph.style.backgroundColor =
        "yellow";

    paragraph.style.padding =
        "10px";

});
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", () => {
    console.log("parent clicked");
});

child.addEventListener("click", () => {
    console.log("child clicked");
});
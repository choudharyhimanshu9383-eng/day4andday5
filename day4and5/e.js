const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", function (e) {

    console.log("e.target =", e.target);
    console.log("e.currentTarget =", e.currentTarget);

    console.log("Target ID:", e.target.id);
    console.log("CurrentTarget ID:", e.currentTarget.id);

});
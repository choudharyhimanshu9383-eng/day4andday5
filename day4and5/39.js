const form =
document.getElementById("myForm");

form.addEventListener(
    "submit",
    function(e) {

        // Page reload stop
        e.preventDefault();

        // Input values
        const name =
        document.getElementById(
            "name"
        ).value.trim();

        const email =
        document.getElementById(
            "email"
        )
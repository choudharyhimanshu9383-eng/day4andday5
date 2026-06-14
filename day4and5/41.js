const sessionCountEl =
document.getElementById(
    "sessionCount"
);

const localCountEl =
document.getElementById(
    "localCount"
);

const sessionBtn =
document.getElementById(
    "sessionBtn"
);

const localBtn =
document.getElementById(
    "localBtn"
);

// Load values
let sessionCount =
Number(
    sessionStorage.getItem(
        "sessionCounter"
    )
) || 0;

let localCount =
Number(
    localStorage.getItem(
        "localCounter"
    )
) || 0;

// Show values
sessionCountEl.textContent =
sessionCount;

localCountEl.textContent =
localCount;

// Session Counter
sessionBtn.addEventListener(
    "click",
    () => {

        sessionCount++;

        sessionStorage.setItem(
            "sessionCounter",
            sessionCount
        );
    });
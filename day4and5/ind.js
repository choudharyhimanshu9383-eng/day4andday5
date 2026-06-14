let errorCount = 0;

function updateErrorCount() {

    document.getElementById(
        "errorCount"
    ).textContent =
    `Errors: ${errorCount}`;
}

function loadData() {

    const success =
        Math.random() > 0.5;

    if (!success) {

        throw new Error(
            "Server is unavailable"
        );
    }

    document.getElementById(
        "status"
    ).innerHTML =
    `
    <h3>
        Data Loaded Successfully
    </h3>
    `;

    document.getElementById(
        "retryArea"
    ).innerHTML = "";
}

window.onerror =
function(
    message,
    source,
    line,
    column,
    error
) {

    errorCount++;

    updateErrorCount();

    showErrorUI(message);

    return true;
};

function showErrorUI(message) {

    document.getElementById(
        "status"
    ).innerHTML =
    `
    <h3>
        Something went wrong
    </h3>

    <p>
        ${message}
    </p>
    `;

    document.getElementById(
        "retryArea"
    ).innerHTML =
    `
    <button id="retryBtn">
        Try Again
    </button>
    `;

    document
    .getElementById("retryBtn")
    .onclick =
    retryAction;
}

function retryAction() {

    try {

        loadData();

    } catch(err) {

        window.onerror(
            err.message,
            "",
            0,
            0,
            err
        );
    }
}

document
.getElementById("loadBtn")
.onclick =
function() {

    try {

        loadData();

    } catch(err) {

        window.onerror(
            err.message,
            "",
            0,
            0,
            err
        );
    }
};
const copyBtn = document.getElementById("copyBtn");
const textBox = document.getElementById("text");

copyBtn.addEventListener("click", async () => {

    const text = textBox.value;

    try {
        // Modern Clipboard API
        await navigator.clipboard.writeText(text);

        copyBtn.textContent = "Copied! ✓";

        setTimeout(() => {
            copyBtn.textContent = "Copy to Clipboard";
        }, 2000);

    } catch (error) {

        // Fallback Method
        try {
            textBox.select();
            textBox.setSelectionRange(0, 99999);

            document.execCommand("copy");

            copyBtn.textContent = "Copied! ✓";

            setTimeout(() => {
                copyBtn.textContent = "Copy to Clipboard";
            }, 2000);

        } catch (err) {
            alert("Copy permission denied or not supported.");
        }
    }
});
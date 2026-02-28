


const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        // Clear
        if (button.classList.contains("clear")) {
            display.value = "";
        }

        // Delete
        else if (button.classList.contains("delete")) {
            display.value = display.value.slice(0, -1);
        }

        // Calculate
        else if (button.classList.contains("equal")) {
            try {
                display.value = eval(display.value);
            } catch {
                display.value = "Error";
            }
        }

        // Numbers & operators
        else {
            const value = button.dataset.value;
            if (value) {
                display.value += value;
            }
        }
    });
});
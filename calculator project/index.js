const buttons = document.querySelectorAll(".btn");
const input = document.querySelector("input");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.textContent;

        if (value === "AC") {
            input.value = "";
        } else if (value === "CE") {
            input.value = input.value.slice(0, -1);
        } else if (value === "=") {
            try {
                input.value = eval(input.value);
            } catch (error) {
                input.value = "ERROR";
            }
        } else {
            input.value += value; // <== This is the important part you missed!
        }
    });
});

document.addEventListener("keydown", (e) => {
    const clk = e.key


    if (!isNaN(clk) || "+-*/.%".includes(clk)) {
        input.value += clk
    }

    else if (clk === "Enter") {
        try {
            input.value = eval(input.value)
        }
        catch (error) {
            input.value = "ERROR"
        }
    }
    else if (clk === "Backspace") {
        input.value = input.value.slice(0, -1)
    }
    else if (clk === "Escape") {
        input.value = "";
    }

})
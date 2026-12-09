
let display = document.getElementById("display");
let expression = "";

function append(value) {
    expression += value;
    display.value = expression;
}

function clearDisplay() {
    expression = "";
    display.value = "0";
}

function deleteLast() {
    expression = expression.slice(0, -1);
    display.value = expression || "0";
}

function percentage() {
    expression += "/100";
    display.value = expression;
}

function calculate() {
    try {
        if (!expression) return;

        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        let result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        expression = String(result);
        display.value = expression;

    } catch {
        expression = "";
        display.value = "Error";
    }
}

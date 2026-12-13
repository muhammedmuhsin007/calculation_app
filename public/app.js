const inputA = document.getElementById("a");
const inputB = document.getElementById("b");
const button = document.getElementById("add-btn");
const output = document.getElementById("output");
async function calculate() {
    const a = inputA.value.trim();
    const b = inputB.value.trim();
    const response = await fetch(`/add?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`);
    const data = await response.json();
    output.textContent = response.ok
        ? `Result: ${data.result}`
        : `Error: ${data.error}`;
}
button.addEventListener("click", calculate);
export {};

//.
const inputA = document.getElementById("a") as HTMLInputElement;
const inputB = document.getElementById("b") as HTMLInputElement;
const addButton = document.getElementById("add-btn") as HTMLButtonElement;
const multiplyButton = document.getElementById("multiply-btn") as HTMLButtonElement;
const output = document.getElementById("output") as HTMLParagraphElement;

interface CalcResponse {
  result?: number;
  error?: string;
}

type Operation = "add" | "multiply";

async function calculate(operation: Operation): Promise<void> {
  const a = inputA.value.trim();
  const b = inputB.value.trim();

  const response = await fetch(
    `/${operation}?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`
  );
  const data: CalcResponse = await response.json();

  output.textContent = response.ok
    ? `Result: ${data.result}`
    : `Error: ${data.error}`;
}

addButton.addEventListener("click", () => calculate("add"));
multiplyButton.addEventListener("click", () => calculate("multiply"));

export {};
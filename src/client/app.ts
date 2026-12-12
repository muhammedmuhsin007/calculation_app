const inputA = document.getElementById("a") as HTMLInputElement;
const inputB = document.getElementById("b") as HTMLInputElement;
const button = document.getElementById("add-btn") as HTMLButtonElement;
const output = document.getElementById("output") as HTMLParagraphElement;

interface AddResponse {
  result?: number;
  error?: string;
}

async function calculate(): Promise<void> {
  const a = inputA.value.trim();
  const b = inputB.value.trim();

  const response = await fetch(
    `/add?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`
  );
  const data: AddResponse = await response.json();

  output.textContent = response.ok
    ? `Result: ${data.result}`
    : `Error: ${data.error}`;
}

button.addEventListener("click", calculate);

export {};
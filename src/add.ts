// optional + or - sign, then digits (decimals allowed). Nothing else.
const NUMBER_PATTERN = /^[+-]?(\d+\.?\d*|\.\d+)$/;

export function isValidNumber(value: unknown): value is string {
  return typeof value === "string" && NUMBER_PATTERN.test(value);
}

export function add(a: string, b: string): number {
  return Number(a) + Number(b);
}

export function multiply(a: string, b: string): number {
  return Number(a) * Number(b);
}
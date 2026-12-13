import { describe, it, expect } from "vitest";
import { add, isValidNumber } from "./add";

describe("isValidNumber", () => {
  it("accepts plain, signed and decimal numbers", () => {
    expect(isValidNumber("5")).toBe(true);
    expect(isValidNumber("+5")).toBe(true);
    expect(isValidNumber("-5")).toBe(true);
    expect(isValidNumber("2.5")).toBe(true);
  });

  it("rejects everything else", () => {
    expect(isValidNumber("")).toBe(false);
    expect(isValidNumber("abc")).toBe(false);
    expect(isValidNumber("0x10")).toBe(false);
    expect(isValidNumber("1e3")).toBe(false);
    expect(isValidNumber("5-")).toBe(false);
    expect(isValidNumber(undefined)).toBe(false);
  });
});

describe("add", () => {
  it("adds positive numbers", () => {
    expect(add("2", "3")).toBe(5);
  });

  it("handles signs", () => {
    expect(add("-5", "+3")).toBe(-2);
  });
});
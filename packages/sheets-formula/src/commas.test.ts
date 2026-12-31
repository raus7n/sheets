import { describe, expect, it } from "vitest";
import { FormulaError, calculate, type Context } from "./index";

const empty = { sheet: "S", getCell: () => null, extent: () => ({ rows: 0, cols: 0 }) } as unknown as Context;

describe("a comma is a thousands separator only where it groups digits", () => {
  it.each([
    ['=VALUE("1,234.5")', 1234.5],
    ['=VALUE("1,23,456")', 123456],
    ['=VALUE("1,5")', "#VALUE!"],
    ['=VALUE("1,2,3")', "#VALUE!"],
  ])("%s", (formula, expected) => {
    const value = calculate(formula, empty);
    expect(value instanceof FormulaError ? value.code : value).toEqual(expected);
  });
});

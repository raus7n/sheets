import { describe, expect, it } from "vitest";
import { BigSheetStore } from "./bigSheet";

describe("typed numbers with commas", () => {
  it.each([
    ["1,234", 1234],
    ["-12,345.6", -12345.6],
    ["1,23,456", 123456],
    ["1,5", "1,5"],
    ["12,50", "12,50"],
    ["1,2,3", "1,2,3"],
  ])("stores %s as %s", (typed, stored) => {
    expect(BigSheetStore.parseInput(typed)?.value).toBe(stored);
  });
});

import { describe, expect, it } from "vitest";
import { currentSectionId, fadeUnder } from "./jump-nav";

describe("fadeUnder", () => {
  it("leaves the text alone while none of it is under the title", () => {
    expect(fadeUnder(0)).toBe("");
    expect(fadeUnder(-40)).toBe("");
  });

  it("eases the fade in over the first pixels", () => {
    expect(fadeUnder(6)).toBe("linear-gradient(transparent 6px, #000 12px)");
  });

  it("hides what is under the title and fades 20px below it", () => {
    expect(fadeUnder(300)).toBe(
      "linear-gradient(transparent 300px, #000 320px)",
    );
  });
});

const at = (...tops: number[]) =>
  tops.map((top, i) => ({ id: "abc"[i], top }));

describe("currentSectionId", () => {
  it("returns the first section before any has reached the line", () => {
    expect(currentSectionId(at(250, 900, 1600), 200)).toBe("a");
  });

  it("returns the last section whose top has reached the line", () => {
    expect(currentSectionId(at(-500, 120, 800), 200)).toBe("b");
  });

  it("counts a section sitting exactly on the line", () => {
    expect(currentSectionId(at(-500, 200, 900), 200)).toBe("b");
  });

  it("keeps the last section once all have passed", () => {
    expect(currentSectionId(at(-2000, -1300, -600), 200)).toBe("c");
  });

  it("returns null when there are no sections", () => {
    expect(currentSectionId([], 200)).toBeNull();
  });
});

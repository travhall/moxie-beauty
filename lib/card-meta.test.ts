import { describe, expect, it } from "vitest";
import { splitCardMeta } from "./card-meta";

describe("splitCardMeta", () => {
  it("separates a starting price from the other details", () => {
    expect(splitCardMeta(["From $99", "1 hr 15 min"])).toEqual({
      price: { from: true, value: "$99" },
      details: ["1 hr 15 min"],
    });
  });

  it("treats a complimentary service as a price without 'from'", () => {
    expect(splitCardMeta(["Complimentary", "1 hr"])).toEqual({
      price: { from: false, value: "Complimentary" },
      details: ["1 hr"],
    });
  });

  it("keeps the placeholder shown when Square has no price", () => {
    expect(splitCardMeta(["Ask us", "45 min"])).toEqual({
      price: { from: false, value: "Ask us" },
      details: ["45 min"],
    });
  });

  it("returns every item as a detail when none is a price", () => {
    expect(
      splitCardMeta(["Consultation required", "Lasts 12–18 mo"]),
    ).toEqual({
      price: null,
      details: ["Consultation required", "Lasts 12–18 mo"],
    });
  });

  it("does not mistake a later dollar figure for the headline price", () => {
    expect(splitCardMeta(["From $145", "120 min", "Fills from $70"])).toEqual({
      price: { from: true, value: "$145" },
      details: ["120 min", "Fills from $70"],
    });
  });
});

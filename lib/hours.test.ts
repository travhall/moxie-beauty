import { describe, expect, it } from "vitest";
import {
  dayLabel,
  formatTime,
  openDayRanges,
  openingHoursSpecification,
  shortOpenDays,
  type DayHours,
} from "./hours";

const open = (day: DayHours["day"], opens = "10:00", closes = "19:00") => ({
  day,
  opens,
  closes,
});
const closed = (day: DayHours["day"]) => ({ day, opens: null, closes: null });

const tueToSat: DayHours[] = [
  closed("Monday"),
  open("Tuesday"),
  open("Wednesday"),
  open("Thursday"),
  open("Friday"),
  open("Saturday"),
  closed("Sunday"),
];

const withGap: DayHours[] = [
  closed("Monday"),
  open("Tuesday"),
  open("Wednesday"),
  open("Thursday", "09:00", "15:00"),
  closed("Friday"),
  open("Saturday", "09:00", "13:00"),
  closed("Sunday"),
];

describe("formatTime", () => {
  it("writes whole hours without minutes", () => {
    expect(formatTime("10:00")).toBe("10 AM");
    expect(formatTime("19:00")).toBe("7 PM");
  });

  it("keeps minutes when there are any", () => {
    expect(formatTime("17:45")).toBe("5:45 PM");
  });

  it("handles noon and just after midnight", () => {
    expect(formatTime("12:00")).toBe("12 PM");
    expect(formatTime("00:30")).toBe("12:30 AM");
  });
});

describe("dayLabel", () => {
  it("shows the times, or Closed", () => {
    expect(dayLabel(open("Tuesday"))).toBe("10 AM – 7 PM");
    expect(dayLabel(closed("Monday"))).toBe("Closed");
  });
});

describe("openDayRanges", () => {
  it("joins consecutive open days into one range", () => {
    expect(openDayRanges(tueToSat)).toEqual([
      { first: "Tuesday", last: "Saturday" },
    ]);
  });

  it("splits around a closed day", () => {
    expect(openDayRanges(withGap)).toEqual([
      { first: "Tuesday", last: "Thursday" },
      { first: "Saturday", last: "Saturday" },
    ]);
  });

  it("is empty when every day is closed", () => {
    expect(openDayRanges([closed("Monday")])).toEqual([]);
  });
});

describe("shortOpenDays", () => {
  it("abbreviates a single range", () => {
    expect(shortOpenDays(tueToSat)).toBe("Tue – Sat");
  });

  it("lists separate ranges, with a lone day on its own", () => {
    expect(shortOpenDays(withGap)).toBe("Tue – Thu, Sat");
  });
});

describe("openingHoursSpecification", () => {
  it("groups days that share the same times", () => {
    expect(openingHoursSpecification(tueToSat)).toEqual([
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ]);
  });

  it("separates different times and leaves closed days out", () => {
    expect(
      openingHoursSpecification(withGap).map((s) => [s.dayOfWeek, s.closes]),
    ).toEqual([
      [["Tuesday", "Wednesday"], "19:00"],
      [["Thursday"], "15:00"],
      [["Saturday"], "13:00"],
    ]);
  });
});

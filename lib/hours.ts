/**
 * Turns one week of opening hours into everything the site shows: the daily
 * rows, the "Tue – Sat" summary and the structured data for search engines.
 */

export type Weekday =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface DayHours {
  day: Weekday;
  /** 24-hour "HH:MM", or null when closed. */
  opens: string | null;
  closes: string | null;
}

export interface DayRange {
  first: Weekday;
  last: Weekday;
}

export const abbreviateDay = (day: Weekday): string => day.slice(0, 3);

export const isOpen = (
  hours: DayHours,
): hours is DayHours & { opens: string; closes: string } =>
  hours.opens !== null && hours.closes !== null;

/** "17:45" becomes "5:45 PM"; whole hours drop the minutes. */
export function formatTime(time: string): string {
  const [hour, minute] = time.split(":").map(Number);
  const suffix = hour < 12 ? "AM" : "PM";
  const clock = hour % 12 || 12;
  const minutes = minute ? `:${String(minute).padStart(2, "0")}` : "";
  return `${clock}${minutes} ${suffix}`;
}

export function dayLabel(hours: DayHours): string {
  return isOpen(hours)
    ? `${formatTime(hours.opens)} – ${formatTime(hours.closes)}`
    : "Closed";
}

/** Runs of consecutive open days, in the order the week is listed. */
export function openDayRanges(week: readonly DayHours[]): DayRange[] {
  const ranges: DayRange[] = [];
  let previousOpen = false;
  for (const hours of week) {
    const open = isOpen(hours);
    if (open && previousOpen) ranges[ranges.length - 1].last = hours.day;
    else if (open) ranges.push({ first: hours.day, last: hours.day });
    previousOpen = open;
  }
  return ranges;
}

/** "Tue – Sat", or "Tue – Thu, Sat" when there is a day off in between. */
export function shortOpenDays(week: readonly DayHours[]): string {
  return openDayRanges(week)
    .map(({ first, last }) =>
      first === last
        ? abbreviateDay(first)
        : `${abbreviateDay(first)} – ${abbreviateDay(last)}`,
    )
    .join(", ");
}

/** schema.org entries, one for each distinct pair of times. */
export function openingHoursSpecification(week: readonly DayHours[]) {
  const byTimes = new Map<
    string,
    { days: Weekday[]; opens: string; closes: string }
  >();
  for (const hours of week) {
    if (!isOpen(hours)) continue;
    const key = `${hours.opens}-${hours.closes}`;
    const group = byTimes.get(key);
    if (group) group.days.push(hours.day);
    else {
      byTimes.set(key, {
        days: [hours.day],
        opens: hours.opens,
        closes: hours.closes,
      });
    }
  }
  return [...byTimes.values()].map(({ days, opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days,
    opens,
    closes,
  }));
}

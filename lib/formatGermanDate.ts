export type DayOffset = "today" | "tomorrow";

/** Formats a date as `DD.MM.YYYY` (German-style), matching the legacy site. */
export function formatGermanDate(day: DayOffset = "today"): string {
  const date = new Date();
  if (day === "tomorrow") {
    date.setDate(date.getDate() + 1);
  }

  const dd = date.getDate();
  const mm = date.getMonth() + 1;
  const yyyy = date.getFullYear();

  const ddStr = dd < 10 ? `0${dd}` : String(dd);
  const mmStr = mm < 10 ? `0${mm}` : String(mm);

  return `${ddStr}.${mmStr}.${yyyy}`;
}

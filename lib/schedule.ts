export type WeeklyGathering = { weekday: number; label: string; hour: number; minute: number };

export type GatheringException = {
  /** Local Africa/Lagos calendar date, YYYY-MM-DD. */
  date: string;
  kind: "cancelled" | "override";
  label?: string;
  hour?: number;
  minute?: number;
  venue?: string;
};

export type NextGathering = {
  date: Date;
  dayLabel: string;
  dateLabel: string;
  timeLabel: string;
  venue?: string;
  isOverride: boolean;
};

const timeZone = "Africa/Lagos";
const dayMs = 86_400_000;

export function lagosDateParts(instant: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(instant);
  const read = (key: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === key)?.value);
  return { year: read("year"), month: read("month"), day: read("day"), hour: read("hour"), minute: read("minute") };
}

export function getNextGathering(now: Date, weekly: readonly WeeklyGathering[], exceptions: readonly GatheringException[] = []): NextGathering | null {
  const local = lagosDateParts(now);
  const today = Date.UTC(local.year, local.month - 1, local.day);

  for (let offset = 0; offset <= 14; offset += 1) {
    const calendarDay = new Date(today + offset * dayMs);
    const dateKey = calendarDay.toISOString().slice(0, 10);
    const exception = exceptions.find((item) => item.date === dateKey);
    if (exception?.kind === "cancelled") continue;
    const regular = weekly.find((item) => item.weekday === calendarDay.getUTCDay());
    if (!regular && exception?.kind !== "override") continue;
    const hour = exception?.kind === "override" ? exception.hour : regular?.hour;
    const minute = exception?.kind === "override" ? exception.minute : regular?.minute;
    if (hour === undefined || minute === undefined) continue;
    if (offset === 0 && local.hour * 60 + local.minute > hour * 60 + minute) continue;

    // Africa/Lagos observes UTC+1 and has no daylight-saving transition.
    const date = new Date(calendarDay.getTime() + (hour - 1) * 3_600_000 + minute * 60_000);
    const dateLabel = new Intl.DateTimeFormat("en-NG", { timeZone, day: "numeric", month: "short", year: "numeric" }).format(date);
    const timeLabel = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "numeric", minute: "2-digit", hour12: true }).format(date).toUpperCase() + " WAT";
    return {
      date,
      dayLabel: offset === 0 ? "Today" : (exception?.label ?? regular?.label ?? new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone }).format(date)),
      dateLabel,
      timeLabel,
      venue: exception?.venue,
      isOverride: exception?.kind === "override",
    };
  }
  return null;
}

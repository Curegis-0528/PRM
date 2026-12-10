import type { EventEdition, TerritorialSeason } from "../content/types";

function watDateKey(now: Date): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const part = (key: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === key)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function validDateKey(value?: string): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function verifiedExternalUrl(value?: string) {
  if (!value) return false;
  try { return new URL(value).protocol === "https:"; }
  catch { return false; }
}

export function getFeaturedEdition(editions: readonly EventEdition[]): EventEdition | null {
  return [...editions]
    .filter((item) => item.state === "published" && item.status && item.status !== "completed" && resolveEventEdition(item).phase !== "completed")
    .sort((a, b) => (b.startDate ?? "").localeCompare(a.startDate ?? ""))[0] ?? null;
}

export function resolveEventEdition(edition: EventEdition, now = new Date()) {
  const today = watDateKey(now);
  const confirmedDates = validDateKey(edition.startDate) && validDateKey(edition.endDate) && edition.startDate <= edition.endDate;
  const phase = edition.status === "cancelled" || edition.status === "postponed"
    ? edition.status
    : !confirmedDates ? "awaiting-dates"
      : today < edition.startDate! ? "upcoming"
        : today > edition.endDate! ? "completed" : "during";
  const registrationOpen = phase !== "cancelled" && phase !== "postponed" && phase !== "completed" &&
    confirmedDates && edition.registrationState === "open" && verifiedExternalUrl(edition.registrationUrl) &&
    (!edition.registrationOpensAt || now >= new Date(edition.registrationOpensAt)) &&
    (!edition.registrationClosesAt || now <= new Date(edition.registrationClosesAt));
  return { phase, confirmedDates, registrationOpen };
}

export function resolveTerritorialSeason(season: TerritorialSeason, now = new Date()) {
  const today = watDateKey(now);
  const validDates = validDateKey(season.startDate) && validDateKey(season.endDate) && season.startDate <= season.endDate;
  const elapsedDays = validDates ? Math.round((Date.parse(`${season.endDate}T00:00:00Z`) - Date.parse(`${season.startDate}T00:00:00Z`)) / 86_400_000) + 1 : 0;
  const confirmedDuration = elapsedDays === 40;
  const phase = season.status === "cancelled" ? "cancelled"
    : !confirmedDuration ? "invalid-dates"
      : today < season.startDate ? "upcoming"
        : today > season.endDate ? "completed" : "active";
  const dayNumber = phase === "active"
    ? Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${season.startDate}T00:00:00Z`)) / 86_400_000) + 1
    : null;
  return { phase, dayNumber, confirmedDuration };
}

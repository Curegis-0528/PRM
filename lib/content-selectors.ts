import type { MessageSeries, Publication, Teaching, Testimony } from "../content/types";

export function publishedTeachings(series: MessageSeries, now = new Date()): Teaching[] {
  return series.teachings
    .filter((item) => item.state === "published" && (!item.publishedAt || new Date(item.publishedAt) <= now))
    .sort((a, b) => a.sequence - b.sequence);
}

export function publishedSeries(series: readonly MessageSeries[], now = new Date()): MessageSeries[] {
  return series.filter((item) => item.state === "published")
    .map((item) => ({ ...item, teachings: publishedTeachings(item, now) }));
}

export function currentSeries(series: readonly MessageSeries[]): MessageSeries | null {
  return series.find((item) => item.featured && item.teachingStatus === "ongoing") ?? null;
}

export function latestTeaching(series: MessageSeries | null): Teaching | null {
  if (!series) return null;
  return [...series.teachings].sort((a, b) =>
    (b.publishedAt ?? b.taughtAt ?? "").localeCompare(a.publishedAt ?? a.taughtAt ?? "") || b.sequence - a.sequence
  )[0] ?? null;
}

export function publishedTestimonies(items: readonly Testimony[]): Testimony[] {
  return items.filter((item) => item.state === "published" && item.consentConfirmed);
}

export function publishedPublications(items: readonly Publication[]): Publication[] {
  return items.filter((item) => item.state === "published");
}

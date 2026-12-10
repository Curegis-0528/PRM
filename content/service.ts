import { announcements, eventFamilies, messageSeries, publications, territorialSeasons, testimonies } from "./fixtures";
import type { Announcement, MessageSeries, Teaching } from "./types";
import { getFeaturedEdition, resolveTerritorialSeason } from "@/lib/event-lifecycle";
import { currentSeries, latestTeaching, publishedPublications, publishedSeries, publishedTeachings, publishedTestimonies } from "@/lib/content-selectors";
import { activeAnnouncement } from "@/lib/announcements";

/** Public fixture adapter. Replace internals with a protected CMS repository later. */
export function getPublishedSeries(): MessageSeries[] {
  return publishedSeries(messageSeries);
}

export function getSeriesBySlug(slug: string): MessageSeries | undefined {
  return getPublishedSeries().find((series) => series.slug === slug);
}

export function getPublishedTeachings(series: MessageSeries): Teaching[] {
  return publishedTeachings(series);
}

export function getCurrentSeries(): MessageSeries | null {
  return currentSeries(getPublishedSeries());
}

export function getLatestCurrentTeaching(): Teaching | null {
  return latestTeaching(getCurrentSeries());
}

export function getPublishedTestimonies() {
  return publishedTestimonies(testimonies);
}

export function getPublishedPublications() {
  return publishedPublications(publications);
}

export function getEventFamily(id: "priesthood-summit" | "revival-summit") {
  const family = eventFamilies.find((item) => item.id === id)!;
  return { ...family, editions: family.editions.filter((item) => item.state === "published") };
}

export function getUpcomingEdition(id: "priesthood-summit" | "revival-summit") {
  return getFeaturedEdition(getEventFamily(id).editions);
}

export function getCurrentTerritorialSeason() {
  return [...territorialSeasons]
    .filter((item) => item.state === "published" && item.status !== "completed" && resolveTerritorialSeason(item).phase !== "completed")
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0] ?? null;
}

export function getActiveAnnouncement(now = new Date()): Announcement | null {
  return activeAnnouncement(announcements, now);
}

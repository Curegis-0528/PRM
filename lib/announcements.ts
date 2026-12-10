import type { Announcement } from "../content/types";

export function activeAnnouncement(items: readonly Announcement[], now = new Date(), dismissed: readonly string[] = []): Announcement | null {
  const timestamp = now.getTime();
  return [...items]
    .filter((item) => item.enabled && !dismissed.includes(item.id) &&
      new Date(item.startsAt).getTime() <= timestamp && timestamp <= new Date(item.endsAt).getTime())
    .sort((a, b) => b.priority - a.priority)[0] ?? null;
}

import { site } from "@/content/site";
import { gatheringExceptions } from "@/content/fixtures";
import { getNextGathering } from "./schedule";

export type { NextGathering } from "./schedule";

/** Display the next confirmed regular meeting or approved exception. */
export function getNextScheduledGathering(now = new Date()) {
  return getNextGathering(now, site.gatherings, gatheringExceptions);
}

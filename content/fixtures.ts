import type { Announcement, EventFamily, MessageSeries, Publication, TerritorialSeason, Testimony } from "./types";
import type { GatheringException } from "@/lib/schedule";
import { TELEGRAM_CHANNEL_URL, teachingsForSeries } from "./teaching-catalog";

/** Published collection names and verified teaching links supplied by PRM. */
export const messageSeries: MessageSeries[] = [
  { id: "superiority-of-prayer", slug: "superiority-of-prayer", title: "Superiority of Prayer", minister: "Pastor Chuka Ukeni", workingArtwork: { src: "/working-artwork/superiority-of-prayer.jpeg", alt: "Supplied Superiority of Prayer event flyer featuring Pastor Chuka Ukeni; working series artwork under review", width: 1280, height: 720 }, state: "published", theme: "blue", teachings: teachingsForSeries("superiority-of-prayer") },
  { id: "discipleship-manual-series", slug: "discipleship-manual-series", title: "Discipleship Manual Series", state: "published", theme: "sage", teachings: teachingsForSeries("discipleship-manual-series") },
  { id: "purpose-series", slug: "purpose-series", title: "Purpose series", state: "published", theme: "clay", teachings: teachingsForSeries("purpose-series") },
  { id: "financial-freedom-series", slug: "financial-freedom-series", title: "Financial freedom series", state: "published", theme: "gold", teachings: teachingsForSeries("financial-freedom-series") },
  { id: "the-believers-foundation", slug: "the-believers-foundation", title: "The Believer's Foundation", state: "published", theme: "plum", teachings: teachingsForSeries("the-believers-foundation") },
  { id: "basic-doctrine-series", slug: "basic-doctrine-series", title: "Basic Doctrine series", state: "published", theme: "slate", teachings: teachingsForSeries("basic-doctrine-series") },
  { id: "priesthood-series", slug: "priesthood-series", title: "Priesthood Series", state: "published", theme: "teal", teachings: teachingsForSeries("priesthood-series") },
  { id: "wisdom-series", slug: "wisdom-series", title: "Wisdom Series", state: "published", theme: "umber", teachings: teachingsForSeries("wisdom-series") },
];

/** Empty until a consented, approved story is supplied. */
export const testimonies: Testimony[] = [];

/** Empty until files, metadata and distribution permission are supplied. */
export const publications: Publication[] = [];

/** No event is designated upcoming. Historical themes are supplied by PRM. */
export const eventFamilies: EventFamily[] = [
  {
    id: "priesthood-summit", title: "Priesthood Summit", typicalMonth: "May",
    editions: [
      { id: "priesthood-2025", year: 2025, theme: "The Hedge", state: "published" },
      { id: "priesthood-2026", year: 2026, theme: "Spiritual Maturity", state: "published" },
    ],
  },
  {
    id: "revival-summit", title: "Revival Summit", typicalMonth: "November",
    editions: [
      { id: "revival-2023", year: 2023, theme: "Kingdom Of Priests", state: "published" },
      { id: "revival-2024", year: 2024, theme: "The Overcomers", state: "published" },
      { id: "revival-2025", year: 2025, theme: "Exceeding Strength", state: "published" },
      { id: "revival-2026", year: 2026, theme: "Salt of the Earth", state: "published" },
    ],
  },
];

/** No announcement is active without a ministry-confirmed message and window. */
export const announcements: Announcement[] = [];

/** No season is announced until dates and participation guidance are approved. */
export const territorialSeasons: TerritorialSeason[] = [];

/** Add only ministry-confirmed cancellations, relocations or special schedules. */
export const gatheringExceptions: GatheringException[] = [];

export const integrations = {
  telegramUrl: TELEGRAM_CHANNEL_URL as string | null,
  mapDestination: null as string | null,
  contactEmail: null as string | null,
  contactPhone: null as string | null,
  foundationIntakeOpen: false,
  partnershipIntakeOpen: false,
} as const;

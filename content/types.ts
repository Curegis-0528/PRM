export type PublicationState = "draft" | "published" | "archived";

export type ApprovedMedia = {
  /** Approved file in /public; never a draft upload or third-party hotlink. */
  src: string;
  alt: string;
  width: number;
  height: number;
  focalPoint?: string;
  credit?: string;
  rightsConfirmed: true;
};

export type WorkingMedia = {
  /** Supplied for design review, before final series artwork is approved. */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Teaching = {
  id: string;
  seriesId: string;
  title: string;
  sequence: number;
  state: PublicationState;
  /** Date supplied with the teaching; no teaching/publication meaning inferred. */
  datedAt?: string;
  taughtAt?: string;
  publishedAt?: string;
  minister?: string;
  description?: string;
  summary?: string;
  durationSeconds?: number;
  audioUrl?: string;
  telegramUrl?: string;
};

export type MessageSeries = {
  id: string;
  slug: string;
  title: string;
  description?: string;
  minister?: string;
  artwork?: ApprovedMedia;
  workingArtwork?: WorkingMedia;
  state: PublicationState;
  teachingStatus?: "ongoing" | "completed";
  featured?: boolean;
  theme: "blue" | "gold" | "sage" | "clay" | "plum" | "slate" | "teal" | "umber";
  teachings: Teaching[];
};

export type Testimony = {
  id: string;
  name: string;
  excerpt: string;
  fullText?: string;
  category?: string;
  portrait?: ApprovedMedia;
  state: PublicationState;
  consentConfirmed: boolean;
};

export type Publication = {
  id: string;
  slug: string;
  title: string;
  author?: string;
  description?: string;
  cover?: ApprovedMedia;
  state: PublicationState;
  permittedUrl?: string;
};

export type EventEdition = {
  id: string;
  year: number;
  theme: string;
  state: PublicationState;
  status?: "announced" | "cancelled" | "postponed" | "completed";
  startDate?: string;
  endDate?: string;
  venue?: string;
  schedule?: string;
  registrationState?: "open" | "closed" | "cancelled";
  registrationOpensAt?: string;
  registrationClosesAt?: string;
  registrationUrl?: string;
  artwork?: ApprovedMedia;
};

export type EventFamily = {
  id: "priesthood-summit" | "revival-summit";
  title: string;
  typicalMonth: string;
  editions: EventEdition[];
};

export type Announcement = {
  id: string;
  title: string;
  message: string;
  href?: string;
  startsAt: string;
  endsAt: string;
  priority: number;
  enabled: boolean;
};

export type TerritorialSeason = {
  id: string;
  label: string;
  state: PublicationState;
  status: "announced" | "cancelled" | "completed";
  /** Confirmed local WAT dates, YYYY-MM-DD. */
  startDate: string;
  endDate: string;
  instructions?: string;
};

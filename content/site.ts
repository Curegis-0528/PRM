export const site = {
  name: "Pillars of Righteousness Ministries",
  shortName: "PRM",
  concept: "Discipleship Unto Dominion.",
  heroSupport: "Building men into spiritual maturity through Biblical, holistic discipleship.",
  vision: "To build men into spiritual maturity through the restoration of Biblical, holistic discipleship; Discipleship unto dominion.",
  mission: "To promote the complete message of Righteousness and model the accurate Life of Righteousness in the Land (territory) while labouring for the total redemption and Liberation of the Land.",
  developmentAreas: [
    "Spiritual and moral development",
    "Personal development",
    "Relationship development",
    "Career and business development",
    "Financial development",
  ],
  coreValues: [
    "Primary focus on Priesthood and practicing Christianity",
    "Highest standards of moral and righteous living",
    "Dogged commitment to spiritual growth and personal development",
    "Strong emphasis on Integrity, Competence and Excellence",
    "Great commitment to reverse and overcome identified negative patterns",
    "Submission to Authority",
    "Succeeding by Righteousness",
  ],
  timezone: "Africa/Lagos",
  address: "20, Ojeowere Street, Off Waterworks road, Abakaliki, Ebonyi state, Nigeria.",
  gatherings: [
    { weekday: 5, label: "Friday", hour: 16, minute: 0 },
    { weekday: 6, label: "Saturday", hour: 16, minute: 0 },
  ],
} as const;

import type { ApprovedMedia } from "./types";

export type HeroScene = {
  id: string;
  label: string;
  visualClass: string;
  media?: ApprovedMedia;
  studySrc?: string;
  studyPosition?: string;
};

export const heroScenes: HeroScene[] = [
  { id: "gathering", label: "The Gathering", visualClass: "scene-gathering", studySrc: "/visual-studies/hero-passage.webp" },
  { id: "word", label: "The Word", visualClass: "scene-word", studySrc: "/visual-studies/paper-study.webp", studyPosition: "75% center" },
  { id: "priesthood", label: "Priesthood", visualClass: "scene-priesthood", studySrc: "/visual-studies/archive-folios.webp" },
  { id: "people", label: "The People", visualClass: "scene-people", studySrc: "/visual-studies/connected-panels.webp" },
  { id: "mandate", label: "The Mandate", visualClass: "scene-mandate", studySrc: "/visual-studies/woven-mandate.webp" },
];

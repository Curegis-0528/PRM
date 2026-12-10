import { test } from "node:test";
import assert from "node:assert/strict";
import { currentSeries, latestTeaching, publishedSeries, publishedTestimonies } from "../lib/content-selectors.ts";

const series = [
  { id: "current", slug: "current", title: "Approved collection", state: "published", theme: "blue", featured: true, teachingStatus: "ongoing", teachings: [
    { id: "older", title: "Older", state: "published", sequence: 1, publishedAt: "2026-11-01T00:00:00Z" },
    { id: "draft", title: "Draft", state: "draft", sequence: 2 },
    { id: "future", title: "Future", state: "published", sequence: 3, publishedAt: "2030-01-01T00:00:00Z" },
    { id: "latest", title: "Latest", state: "published", sequence: 4, publishedAt: "2026-12-01T00:00:00Z" },
  ] },
  { id: "private", slug: "private", title: "Private collection", state: "draft", theme: "gold", teachings: [] },
];

test("public queries exclude draft collections and draft or future teachings", () => {
  const visible = publishedSeries(series, new Date("2026-12-09T00:00:00Z"));
  assert.deepEqual(visible.map((item) => item.id), ["current"]);
  assert.deepEqual(visible[0].teachings.map((item) => item.id), ["older", "latest"]);
  assert.equal(latestTeaching(currentSeries(visible))?.id, "latest");
});

test("a current series must be designated explicitly", () => {
  assert.equal(currentSeries(publishedSeries([{ ...series[0], featured: false }])), null);
});

test("only consented published stories are public", () => {
  const stories = [
    { id: "one", name: "A", excerpt: "Approved", state: "published", consentConfirmed: true },
    { id: "two", name: "B", excerpt: "Private", state: "draft", consentConfirmed: true },
    { id: "three", name: "C", excerpt: "No consent", state: "published", consentConfirmed: false },
  ];
  assert.deepEqual(publishedTestimonies(stories).map((item) => item.id), ["one"]);
});

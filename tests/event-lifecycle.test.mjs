import { test } from "node:test";
import assert from "node:assert/strict";
import { getFeaturedEdition, resolveEventEdition, resolveTerritorialSeason } from "../lib/event-lifecycle.ts";

const edition = {
  id: "sample-edition", year: 2027, theme: "Approved theme", state: "published", status: "announced",
  startDate: "2027-05-14", endDate: "2027-05-16", registrationState: "open",
  registrationUrl: "https://example.org/confirmed-registration",
};

test("an edition moves from upcoming to during to completed on WAT dates", () => {
  assert.equal(resolveEventEdition(edition, new Date("2027-05-13T12:00:00Z")).phase, "upcoming");
  assert.equal(resolveEventEdition(edition, new Date("2027-05-14T00:00:00Z")).phase, "during");
  assert.equal(resolveEventEdition(edition, new Date("2027-05-16T22:59:00Z")).phase, "during");
  assert.equal(resolveEventEdition(edition, new Date("2027-05-16T23:00:00Z")).phase, "completed");
});

test("registration closes with status, date and URL guards", () => {
  const now = new Date("2027-05-14T12:00:00Z");
  assert.equal(resolveEventEdition(edition, now).registrationOpen, true);
  assert.equal(resolveEventEdition({ ...edition, registrationState: "closed" }, now).registrationOpen, false);
  assert.equal(resolveEventEdition({ ...edition, status: "cancelled" }, now).registrationOpen, false);
  assert.equal(resolveEventEdition({ ...edition, registrationUrl: "javascript:alert(1)" }, now).registrationOpen, false);
  assert.equal(resolveEventEdition(edition, new Date("2027-05-17T00:00:00Z")).registrationOpen, false);
});

test("only a published, live edition is featured", () => {
  const old = { ...edition, id: "old", startDate: "2024-05-14", endDate: "2024-05-16" };
  const draft = { ...edition, id: "draft", state: "draft" };
  assert.equal(getFeaturedEdition([old, draft, edition])?.id, "sample-edition");
});

test("territorial day count is inclusive on local WAT dates", () => {
  const season = { id: "sample", label: "Confirmed season", state: "published", status: "announced", startDate: "2027-04-01", endDate: "2027-05-10" };
  assert.equal(resolveTerritorialSeason(season, new Date("2027-03-31T22:59:00Z")).phase, "upcoming");
  assert.equal(resolveTerritorialSeason(season, new Date("2027-03-31T23:00:00Z")).dayNumber, 1);
  assert.equal(resolveTerritorialSeason(season, new Date("2027-05-10T22:59:00Z")).dayNumber, 40);
  assert.equal(resolveTerritorialSeason(season, new Date("2027-05-10T23:00:00Z")).phase, "completed");
  assert.equal(resolveTerritorialSeason({ ...season, endDate: "2027-05-09" }).phase, "invalid-dates");
});

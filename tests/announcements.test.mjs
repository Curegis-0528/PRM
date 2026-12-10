import { test } from "node:test";
import assert from "node:assert/strict";
import { activeAnnouncement } from "../lib/announcements.ts";

const items = [
  { id: "older", title: "A", message: "A", startsAt: "2026-12-01T00:00:00Z", endsAt: "2026-12-20T00:00:00Z", priority: 1, enabled: true },
  { id: "priority", title: "B", message: "B", startsAt: "2026-12-08T00:00:00Z", endsAt: "2026-12-10T00:00:00Z", priority: 2, enabled: true },
  { id: "disabled", title: "C", message: "C", startsAt: "2026-12-01T00:00:00Z", endsAt: "2026-12-20T00:00:00Z", priority: 9, enabled: false },
];

test("only active announcements are shown, by priority, respecting dismissal", () => {
  const now = new Date("2026-12-09T00:00:00Z");
  assert.equal(activeAnnouncement(items, now)?.id, "priority");
  assert.equal(activeAnnouncement(items, now, ["priority"])?.id, "older");
  assert.equal(activeAnnouncement(items, new Date("2026-12-21T00:00:00Z")), null);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { getNextGathering } from "../lib/schedule.ts";

const weekly = [
  { weekday: 5, label: "Friday", hour: 16, minute: 0 },
  { weekday: 6, label: "Saturday", hour: 16, minute: 0 },
];

test("Friday before and at 16:00 WAT remain today's gathering", () => {
  for (const instant of ["2026-12-11T14:59:00Z", "2026-12-11T15:00:00Z"]) {
    const result = getNextGathering(new Date(instant), weekly);
    assert.equal(result?.dayLabel, "Today");
    assert.equal(result?.date.toISOString(), "2026-12-11T15:00:00.000Z");
  }
});

test("Saturday after start and Sunday point to the following Friday", () => {
  for (const instant of ["2026-12-12T15:01:00Z", "2026-12-13T11:00:00Z"]) {
    assert.equal(getNextGathering(new Date(instant), weekly)?.date.toISOString(), "2026-12-18T15:00:00.000Z");
  }
});

test("year boundary uses the local WAT calendar", () => {
  const result = getNextGathering(new Date("2026-12-31T23:30:00Z"), weekly);
  assert.equal(result?.date.toISOString(), "2027-01-01T15:00:00.000Z");
  assert.equal(result?.dayLabel, "Today");
});

test("a cancellation skips the weekly meeting", () => {
  const result = getNextGathering(new Date("2026-12-11T10:00:00Z"), weekly, [
    { date: "2026-12-11", kind: "cancelled" },
  ]);
  assert.equal(result?.date.toISOString(), "2026-12-12T15:00:00.000Z");
});

test("an override can relocate and reschedule a meeting", () => {
  const result = getNextGathering(new Date("2026-12-11T10:00:00Z"), weekly, [
    { date: "2026-12-11", kind: "override", label: "Friday", hour: 18, minute: 30, venue: "Approved alternate venue" },
  ]);
  assert.equal(result?.date.toISOString(), "2026-12-11T17:30:00.000Z");
  assert.equal(result?.timeLabel, "6:30 PM WAT");
  assert.equal(result?.venue, "Approved alternate venue");
  assert.equal(result?.isOverride, true);
});

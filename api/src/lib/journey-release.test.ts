import assert from "node:assert/strict";
import test from "node:test";
import { resolveNextJourneyReleaseAt } from "./journey.js";

test("schedules a first match for the next morning after 09:00", () => {
  const afternoonInBerlin = new Date("2026-08-10T12:00:00.000Z");

  assert.equal(
    resolveNextJourneyReleaseAt(afternoonInBerlin, null).toISOString(),
    "2026-08-11T07:00:00.000Z",
  );
});

test("releases a first match the same morning when it is found before 09:00", () => {
  const earlyMorningInBerlin = new Date("2026-08-10T05:30:00.000Z");

  assert.equal(
    resolveNextJourneyReleaseAt(earlyMorningInBerlin, null).toISOString(),
    "2026-08-10T07:00:00.000Z",
  );
});

test("releases a first match at 09:00 for a registration shortly after midnight", () => {
  const shortlyAfterMidnightInBerlin = new Date("2026-08-09T22:44:00.000Z");

  assert.equal(
    resolveNextJourneyReleaseAt(shortlyAfterMidnightInBerlin, null).toISOString(),
    "2026-08-10T07:00:00.000Z",
  );
});

test("schedules a consciously requested replacement for the following morning", () => {
  const afternoonInBerlin = new Date("2026-08-10T12:00:00.000Z");

  assert.equal(
    resolveNextJourneyReleaseAt(afternoonInBerlin, afternoonInBerlin).toISOString(),
    "2026-08-11T07:00:00.000Z",
  );
});

test("waits until the following morning when the daily window has closed", () => {
  const lateEveningInBerlin = new Date("2026-08-10T20:00:00.000Z");

  assert.equal(
    resolveNextJourneyReleaseAt(lateEveningInBerlin, null).toISOString(),
    "2026-08-11T07:00:00.000Z",
  );
});

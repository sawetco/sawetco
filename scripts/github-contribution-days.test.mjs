import assert from "node:assert/strict";
import { test } from "node:test";
import { parseContributionDays } from "../lib/github-contribution-days.mjs";

test("reads ordered dates, exact counts and levels from the public calendar", () => {
  const html = `
    <td id="contribution-day-component-3-1" data-date="2026-11-04" data-level="4"></td>
    <td data-level="0" data-date="2026-11-02" id="contribution-day-component-1-1"></td>
    <td id="contribution-day-component-2-1" data-level="1" data-date="2026-11-03"></td>
    <td id="unrelated" data-date="2026-11-05"></td>
    <tool-tip for="contribution-day-component-1-1">No contributions on November 2nd.</tool-tip>
    <tool-tip data-view-component="true" for="contribution-day-component-2-1">1 contribution on November 3rd.</tool-tip>
    <tool-tip for="contribution-day-component-3-1">1,234 contributions on November 4th.</tool-tip>
  `;
  assert.deepEqual(parseContributionDays(html), [
    { date: "2026-11-02", count: 0, level: 0 },
    { date: "2026-11-03", count: 1, level: 1 },
    { date: "2026-11-04", count: 1234, level: 4 },
  ]);
});

test("rejects a dated cell with no readable tooltip", () => {
  const html =
    '<td id="contribution-day-component-1-1" data-date="2026-11-02" data-level="3"></td>';
  assert.throws(
    () => parseContributionDays(html),
    /Invalid GitHub contribution day/,
  );
});

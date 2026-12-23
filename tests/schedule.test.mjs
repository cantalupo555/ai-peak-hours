import test from "node:test";
import assert from "node:assert/strict";
import { PROVIDERS } from "../providers.js";
import { formatLeft, isPeak, status, step } from "../schedule.js";

const get = (id) => PROVIDERS.find((p) => p.id === id);
const at = (s) => Date.parse(s);
const iso = (t) => new Date(t).toISOString().slice(0, 16);

test("DeepSeek windows match 01-04 and 06-10 UTC, end excluded", () => {
  for (const [h, want] of [["00:59", 0], ["01:00", 1], ["03:59", 1], ["04:00", 0], ["05:59", 0], ["06:00", 1], ["09:59", 1], ["10:00", 0]])
    assert.equal(isPeak(get("deepseek"), at(`2026-12-24T${h}:00Z`)), !!want, h);
});
test("GLM peaks only 06-10 UTC", () => {
  assert.equal(isPeak(get("glm"), at("2026-12-24T02:00Z")), false);
  assert.equal(isPeak(get("glm"), at("2026-12-24T06:00Z")), true);
});
test("weekend is skipped", () => {
  const st = status(get("glm"), at("2026-12-25T10:00Z"));
  assert.equal(st.peak, false);
  assert.equal(iso(st.next), "2026-12-28T06:00");
});
test("holidays apply only where the provider says so", () => {
  const t = at("2027-01-01T02:00Z");
  assert.equal(isPeak(get("deepseek"), t), false);
  assert.equal(isPeak(get("opencode-go"), t), true);
  assert.equal(iso(status(get("deepseek"), at("2027-02-04T10:00Z")).next), "2027-02-15T01:00");
});
test("daily discounts: MiniMax 15-01 UTC, Qwen 14-00 UTC", () => {
  assert.equal(isPeak(get("minimax-own"), at("2026-12-26T14:59Z")), true);
  assert.equal(isPeak(get("minimax-own"), at("2026-12-26T15:00Z")), false);
  assert.equal(isPeak(get("alibaba-qwen"), at("2026-12-26T14:00Z")), false);
  assert.equal(isPeak(get("alibaba-qwen"), at("2026-12-27T00:00Z")), true);
});
test("custom window across midnight, with daylight saving", () => {
  const r = { tz: "Europe/Rome", days: [5], windows: [["22:00", "02:00"]] };
  assert.equal(isPeak(r, at("2026-12-25T21:00Z")), true);
  assert.equal(isPeak(r, at("2026-12-26T00:59Z")), true);
  assert.equal(isPeak(r, at("2026-12-26T01:00Z")), false);
  assert.equal(iso(status(r, at("2027-07-01T12:00Z")).next), "2027-07-02T20:00");
});
test("always in peak never changes", () => {
  const r = { tz: "UTC", days: [0, 1, 2, 3, 4, 5, 6], windows: [["00:00", "12:00"], ["12:00", "00:00"]] };
  assert.deepEqual(status(r, at("2026-12-24T12:00Z")), { peak: true, next: null });
});
test("minute by minute over a day: warning, start and end once per window", () => {
  let prev; const seen = [];
  for (let t = at("2026-12-24T00:00:30Z"); t < at("2026-12-24T23:00Z"); t += 60_000) {
    const { state, event } = step(prev, status(get("deepseek"), t), t);
    if (event) seen.push(`${event} ${iso(t).slice(11)}`);
    prev = state;
  }
  assert.deepEqual(seen, ["soon 00:45", "started 01:00", "ended 04:00", "soon 05:45", "started 06:00", "ended 10:00"]);
});
test("waking up inside a peak says it started", () => {
  const t = at("2026-12-24T07:00Z");
  assert.equal(step({ peak: false, warned: null }, status(get("glm"), t), t).event, "started");
  const earlier = at("2026-12-24T01:00Z");
  assert.equal(step({ peak: false, warned: earlier }, status(get("deepseek"), t), t).event, "started");
});
test("formatLeft", () => {
  assert.deepEqual([30_000, 80 * 60_000, 3_600_000, 50 * 3_600_000].map((ms) => formatLeft(ms)), ["1 min", "1h20", "1h", "2d 2h"]);
});

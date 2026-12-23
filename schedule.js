import { HOLIDAYS } from "./providers.js";

const MIN = 60_000;
const DAY = 86_400_000;
const formats = new Map();

// Milliseconds to add to a UTC instant to get the wall clock in the zone.
function offset(tz, t) {
  if (!formats.has(tz)) {
    formats.set(tz, new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
      hour: "numeric", minute: "numeric", second: "numeric",
    }));
  }
  const p = Object.fromEntries(formats.get(tz).formatToParts(t).map((x) => [x.type, Number(x.value)]));
  const wall = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return wall - Math.floor(t / 1000) * 1000;
}

function wallToUtc(tz, wall) {
  const guess = wall - offset(tz, wall);
  return wall - offset(tz, guess);
}

const minutes = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

function isPeakDay(rule, day) {
  if (!rule.days.includes(new Date(day).getUTCDay())) return false;
  const date = new Date(day).toISOString().slice(0, 10);
  return !(rule.holidays && HOLIDAYS.some(([from, to]) => date >= from && date <= to));
}

// Wall-clock [start, end) intervals of the windows that begin on the given day.
// A window that ends at or before its start continues into the next day.
function intervals(rule, day) {
  if (!isPeakDay(rule, day)) return [];
  return rule.windows.map(([from, to]) => {
    const start = minutes(from);
    let end = minutes(to);
    if (end <= start) end += 1440;
    return [day + start * MIN, day + end * MIN];
  });
}

export function isPeak(rule, t) {
  const wall = t + offset(rule.tz, t);
  const today = Math.floor(wall / DAY) * DAY;
  return [today - DAY, today].some((d) => intervals(rule, d).some(([a, b]) => wall >= a && wall < b));
}

// Current state and the instant it changes (null if it does not change in the next 15 days).
export function status(rule, now) {
  const peak = isPeak(rule, now);
  const today = Math.floor((now + offset(rule.tz, now)) / DAY) * DAY;
  const edges = [];
  for (let d = -1; d <= 15; d++) {
    for (const edge of intervals(rule, today + d * DAY).flat()) edges.push(wallToUtc(rule.tz, edge));
  }
  const next = edges.filter((t) => t > now).sort((a, b) => a - b).find((t) => isPeak(rule, t) !== peak);
  return { peak, next: next ?? null };
}

export function formatLeft(ms, dayUnit = "d") {
  const total = Math.max(1, Math.ceil(ms / MIN));
  const d = Math.floor(total / 1440);
  const h = Math.floor((total % 1440) / 60);
  const m = total % 60;
  if (d) return h ? `${d}${dayUnit} ${h}h` : `${d}${dayUnit}`;
  if (h) return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
  return `${m} min`;
}

const WARN = 15 * MIN;

// Compares with the previous state and says which notice is due: "soon", "started", "ended" or null.
export function step(prev, st, now) {
  const state = { peak: st.peak, warned: prev?.warned ?? null };
  let event = null;
  if (prev && prev.peak !== st.peak) {
    event = st.peak ? "started" : "ended";
  } else if (!st.peak && st.next && st.next - now <= WARN && prev?.warned !== st.next) {
    event = "soon";
    state.warned = st.next;
  }
  return { state, event };
}

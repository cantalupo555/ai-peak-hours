import { translator } from "./i18n.js";
import { allRules, loadSettings } from "./settings.js";
import { formatLeft, status, step } from "./schedule.js";

async function tick() {
  const now = Date.now();
  const settings = await loadSettings();
  const { t, models } = translator(settings.lang, browser.i18n.getUILanguage());
  const rules = allRules(settings).filter((r) => r.enabled);
  const { states = {} } = await browser.storage.local.get("states");
  const nextStates = {};
  const events = { soon: [], started: [], ended: [] };
  const inPeak = [];

  for (const rule of rules) {
    const st = status(rule, now);
    const { state, event } = step(states[rule.id], st, now);
    nextStates[rule.id] = state;
    if (st.peak) inPeak.push(rule.name);
    if (event && rule.notify && settings.events[event]) {
      const extra = models(rule);
      const name = extra ? `${rule.name} (${extra})` : rule.name;
      events[event].push(st.next ? t(`${event}Line`, { name, left: formatLeft(st.next - now, t("dayUnit")) }) : name);
    }
  }

  await browser.storage.local.set({ states: nextStates });
  await browser.action.setIcon({ path: inPeak.length ? "icons/peak.svg" : "icons/off.svg" });
  await browser.action.setTitle({
    title: inPeak.length ? t("inPeak", { names: inPeak.join(", ") }) : t(rules.length ? "allOff" : "none"),
  });
  // One notice per event type, since most providers share the same hours.
  for (const [type, lines] of Object.entries(events)) {
    if (!lines.length) continue;
    await browser.notifications.create(`peak-${type}`, {
      type: "basic",
      title: t(`${type}Title`),
      message: lines.join("\n"),
      iconUrl: browser.runtime.getURL(type === "ended" ? "icons/off.svg" : "icons/peak.svg"),
    });
  }
}

// Runs are queued so two triggers never read the same old state and notify twice.
let queue = Promise.resolve();
const run = () => (queue = queue.then(tick).catch(console.error));

browser.alarms.onAlarm.addListener(run);
browser.storage.onChanged.addListener((changes) => { if (changes.settings) run(); });
browser.runtime.onStartup.addListener(run);
browser.runtime.onInstalled.addListener(run);

browser.alarms.get("tick").then((alarm) => {
  if (!alarm) browser.alarms.create("tick", { periodInMinutes: 1 });
});

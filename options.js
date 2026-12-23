import { el } from "./dom.js";
import { LANGUAGES, translator } from "./i18n.js";
import { allRules, loadSettings, saveSettings } from "./settings.js";

const $ = (id) => document.getElementById(id);
const form = $("form");
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const tzOptions = new Map([[zone, "myZone"], ["UTC", null], ["Asia/Shanghai", "china"], ["America/Los_Angeles", "pacific"]]);
let tr;

// Built once, so changing the language keeps what was typed in the form.
$("lang").append(el("option", { value: "auto" }), ...Object.entries(LANGUAGES).map(([value, textContent]) => el("option", { value, textContent })));
form.elements.tz.append(...[...tzOptions.keys()].map((value) => el("option", { value })));
for (let i = 0; i < 7; i++) {
  $("days").append(el("label", {}, el("input", { type: "checkbox", name: "day", value: i, defaultChecked: i > 0 && i < 6 }), el("span")));
}

async function update(change) {
  const settings = await loadSettings();
  change(settings);
  await saveSettings(settings);
}

function translatePage(settings) {
  tr = translator(settings.lang, browser.i18n.getUILanguage());
  document.documentElement.lang = tr.lang;
  document.title = `AI Peak Hours: ${tr.t("settings")}`;
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = tr.t(node.dataset.i18n);
  $("lang").options[0].textContent = tr.t("auto");
  $("lang").value = settings.lang;
  for (const option of form.elements.tz.options) {
    const key = tzOptions.get(option.value);
    option.textContent = key ? tr.t(key, { zone }) : option.value;
  }
  // 3 January 2027 is a Sunday.
  const weekday = new Intl.DateTimeFormat(tr.locale, { weekday: "short", timeZone: "UTC" });
  document.querySelectorAll("#days span").forEach((span, i) => { span.textContent = weekday.format(Date.UTC(2027, 0, 3 + i)); });
}

function check(text, rule, key) {
  const input = el("input", { type: "checkbox", checked: rule[key] });
  input.addEventListener("change", () => update((s) => { s.overrides[rule.id] = { ...s.overrides[rule.id], [key]: input.checked }; }));
  return el("label", {}, input, text);
}

async function render() {
  const settings = await loadSettings();
  translatePage(settings);
  const { t, details, locale } = tr;
  for (const input of document.querySelectorAll("[data-event]")) input.checked = settings.events[input.dataset.event];
  $("list").replaceChildren(...allRules(settings).map((r) => {
    const checks = el("div", { className: "checks" }, check(t("follow"), r, "enabled"), check(t("notify"), r, "notify"));
    if (r.custom) {
      const remove = el("button", { type: "button", textContent: t("remove") });
      remove.addEventListener("click", async () => {
        await update((s) => { s.custom = s.custom.filter((c) => c.id !== r.id); delete s.overrides[r.id]; });
        render();
      });
      checks.append(remove);
    }
    const item = el("li", {}, el("strong", { textContent: r.name }), el("p", { className: "dim", textContent: details(r) }), checks);
    if (r.source) {
      const date = new Date(r.checked).toLocaleDateString(locale, { timeZone: "UTC" });
      item.append(el("p", { className: "dim" }, el("a", { href: r.source, target: "_blank", rel: "noreferrer", textContent: t("source") }), `, ${t("checked", { date })}`));
    }
    return item;
  }));
}

$("lang").addEventListener("change", async () => {
  await update((s) => { s.lang = $("lang").value; });
  $("error").textContent = $("test-result").textContent = "";
  render();
});
for (const input of document.querySelectorAll("[data-event]")) {
  input.addEventListener("change", () => update((s) => { s.events[input.dataset.event] = input.checked; }));
}
$("test").addEventListener("click", async () => {
  try {
    await browser.notifications.create("peak-test", { type: "basic", title: tr.t("testTitle"), message: tr.t("testBody"), iconUrl: browser.runtime.getURL("icons/off.svg") });
    $("test-result").textContent = tr.t("testSent");
  } catch (error) {
    console.error(error);
    $("test-result").textContent = tr.t("testFailed");
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const days = d.getAll("day").map(Number);
  const windows = [[d.get("from1"), d.get("to1")], [d.get("from2"), d.get("to2")]].filter(([a, b]) => a || b);
  const name = d.get("name").trim();
  const error = !name ? "errName" : !days.length ? "errDays" : windows.some(([a, b]) => !a || !b) ? "errHalf" : windows.some(([a, b]) => a === b) ? "errSame" : null;
  $("error").textContent = error ? tr.t(error) : "";
  if (error) return;
  const rule = { id: `custom-${crypto.randomUUID()}`, custom: true, enabled: true, name, models: d.get("models").trim(), tz: d.get("tz"), days, windows, holidays: d.has("holidays") };
  await update((s) => { s.custom.push(rule); });
  form.reset();
  render();
});
render();

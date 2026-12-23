import { el } from "./dom.js";
import { translator } from "./i18n.js";
import { HOLIDAYS_UNTIL } from "./providers.js";
import { formatLeft, status } from "./schedule.js";
import { allRules, loadSettings } from "./settings.js";

const $ = (id) => document.getElementById(id);

function clock(at, now, locale) {
  const time = new Date(at).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
  if (new Date(at).toDateString() === new Date(now).toDateString()) return time;
  return `${new Date(at).toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "numeric" })}, ${time}`;
}

async function render() {
  const now = Date.now();
  const settings = await loadSettings();
  const { lang, locale, t, details } = translator(settings.lang, browser.i18n.getUILanguage());
  document.documentElement.lang = lang;
  const rows = allRules(settings).filter((r) => r.enabled).map((r) => ({ r, st: status(r, now) }));
  const count = rows.filter((x) => x.st.peak).length;
  $("summary").textContent = !rows.length ? t("none") : count ? t("count", { n: count, total: rows.length }) : t("allOff");
  $("zone").textContent = t("zone", { zone: Intl.DateTimeFormat().resolvedOptions().timeZone });
  $("stale").textContent = t("stale");
  $("stale").hidden = new Date(now).toISOString().slice(0, 10) <= HOLIDAYS_UNTIL;
  $("options").textContent = t("settings");
  $("list").replaceChildren(...rows.map(({ r, st }) => {
    const values = st.next && { left: formatLeft(st.next - now, t("dayUnit")), time: clock(st.next, now, locale) };
    return el("li", {},
      el("div", { className: "row" }, el("strong", { textContent: r.name }),
        el("span", { className: st.peak ? "peak" : "off", textContent: t(st.peak ? "peak" : "off") })),
      el("p", { textContent: values ? t(st.peak ? "endsIn" : "nextIn", values) : t("noChange") }),
      el("p", { className: "dim", textContent: details(r) }));
  }));
}

$("options").addEventListener("click", () => { browser.runtime.openOptionsPage(); window.close(); });
render();
setInterval(render, 15_000);

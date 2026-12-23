import { PROVIDERS } from "./providers.js";

// settings = { lang, events: { soon, started, ended }, overrides: { [id]: { enabled, notify } }, custom: [rule] }
export async function loadSettings() {
  const { settings } = await browser.storage.local.get("settings");
  return {
    lang: "auto", overrides: {}, custom: [], ...settings,
    events: { soon: true, started: true, ended: true, ...settings?.events },
  };
}

export const saveSettings = (settings) => browser.storage.local.set({ settings });

export function allRules(settings) {
  return [...PROVIDERS, ...settings.custom].map((p) => ({ notify: true, ...p, ...settings.overrides[p.id] }));
}

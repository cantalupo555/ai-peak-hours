import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LANGUAGES, MESSAGES, translator } from "../i18n.js";
import { PROVIDERS } from "../providers.js";

const slots = (s) => (s.match(/\{\w+\}/g) ?? []).sort();
test("every language has the same messages and placeholders", () => {
  assert.deepEqual(Object.keys(MESSAGES), Object.keys(LANGUAGES));
  for (const [lang, messages] of Object.entries(MESSAGES)) {
    assert.deepEqual(Object.keys(messages).sort(), Object.keys(MESSAGES.en).sort(), lang);
    for (const key in messages) assert.deepEqual(slots(messages[key]), slots(MESSAGES.en[key]), `${lang}.${key}`);
  }
});
test("keys used by the pages and providers exist", () => {
  const html = readFileSync(new URL("../options.html", import.meta.url), "utf8");
  const keys = [...html.matchAll(/data-i18n="(\w+)"/g)].map((m) => m[1]);
  for (const p of PROVIDERS) keys.push(p.noteKey, ...(p.modelsKey ? [p.modelsKey] : []));
  assert.ok(keys.length > 20);
  for (const key of keys) assert.ok(MESSAGES.en[key], key);
});
test("language choice, browser language and fallback", () => {
  assert.equal(translator("auto", "pt-PT").lang, "pt");
  assert.equal(translator("it", "pt-BR").lang, "it");
  assert.equal(translator("auto", "de").lang, "en");
});

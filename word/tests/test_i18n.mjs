#!/usr/bin/env node
// Every string shown to the user has a French and a Japanese translation, and
// the ribbon labels in the manifests do too.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { STRINGS } from "../src/locales.js";
import { t } from "../src/i18n.js";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const squash = (s) => s.replace(/\s+/g, " ").trim();
const unquote = (s) => JSON.parse(`"${s}"`);

const used = new Set();

// t("…"), tr("…"), N_("…") in the sources.
const sources = readdirSync(new URL("src/", root), { recursive: true })
  .map((f) => String(f).replace(/\\/g, "/"))
  .filter((f) => f.endsWith(".js") && f !== "i18n.js" && f !== "locales.js");
for (const f of sources) {
  const js = read(`src/${f}`);
  for (const m of js.matchAll(/\b(?:t|tr|N_)\(\s*"((?:[^"\\\n]|\\.)*)"/g)) {
    used.add(unquote(m[1]));
  }
  // A thrown literal would reach the status line untranslated. The spike is a
  // developer tool with no button in the pane.
  if (f === "wordSvgSpike.js") continue;
  assert.ok(
    !/new Error\(\s*["`](?!mapping\.json)/.test(js),
    `${f}: untranslated new Error(...)`
  );
}

// data-i18n markup in the task pane.
const html = read("src/taskpane/taskpane.html");
const body = html.slice(html.indexOf("<body>"));
for (const m of body.matchAll(/<(\w+)\b[^>]*\bdata-i18n(-html)?[\s>][^]*?<\/\1>/g)) {
  const inner = m[0].slice(m[0].indexOf(">") + 1, m[0].lastIndexOf("</"));
  used.add(squash(inner));
}
for (const m of body.matchAll(/<\w+\b[^>]*\bdata-i18n-attr="([^"]+)"[^>]*>/g)) {
  for (const name of m[1].split(" ")) {
    used.add(m[0].match(new RegExp(`\\s${name}="([^"]*)"`))[1]);
  }
}
// Visible English text or labels that carry no data-i18n marker.
for (const m of body.matchAll(/<(button|label|h2|a|option)\b([^>]*)>\s*([A-Za-z][^<]*)</g)) {
  assert.ok(m[2].includes("data-i18n"), `untranslated <${m[1]}>: ${m[3].trim()}`);
}
for (const m of body.matchAll(/<\w+\b[^>]*\s(aria-label|title)="[A-Za-z][^>]*>/g)) {
  assert.ok(m[0].includes("data-i18n-attr"), `untranslated attribute: ${m[0]}`);
}

const placeholders = (s) => [...new Set(s.match(/\{\w+\}/g) || [])].sort();
const missing = [];
for (const id of used) {
  for (const lang of ["fr", "ja"]) {
    if (!STRINGS[id]?.[lang]) missing.push(`${lang}: ${id}`);
    else {
      assert.deepEqual(placeholders(STRINGS[id][lang]), placeholders(id), id);
    }
  }
}
assert.deepEqual(missing, [], "missing translations");
assert.deepEqual(
  Object.keys(STRINGS).filter((id) => !used.has(id)),
  [],
  "unused translations"
);

assert.equal(t("Done.", null, "fr"), "Terminé.");
assert.equal(t("Done.", null, "en"), "Done.");
assert.equal(t("Restored {n} kaeriten views.", { n: 3 }, "ja"), "返り点の表示を 3 件元に戻しました。");

// Ribbon and store strings: each carries fr-FR and ja-JP overrides.
for (const manifest of [
  "manifest.xml",
  "manifest.production.xml",
  "marinamoji-kaeriten-word.xml",
]) {
  const xml = read(manifest);
  const entries = [
    ...xml.matchAll(/<(DisplayName|Description|bt:String)\b[^>]*DefaultValue="[^"]*"\s*(\/>|>[^]*?<\/\1>)/g),
  ];
  assert.ok(entries.length > 8, manifest);
  for (const [entry, tag] of entries) {
    for (const locale of ["fr-FR", "ja-JP"]) {
      const override = tag === "bt:String" ? "bt:Override" : "Override";
      assert.ok(
        entry.includes(`<${override} Locale="${locale}"`),
        `${manifest}: no ${locale} for ${entry.split("\n")[0]}`
      );
    }
  }
}

console.log("test_i18n: ok");

#!/usr/bin/env node
/** Every string the panel shows has a French and a Japanese translation. */
"use strict";

const fs = require("fs");
const path = require("path");
const assert = require("assert");

const root = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const used = new Set();

const html = read("index.html");
for (const m of html.matchAll(/<(\w+)\b[^>]*\sdata-i18n>([^<]*)<\/\1>/g)) {
  used.add(m[2].replace(/\s+/g, " ").trim());
}
// Visible text that is not marked for translation (the name and slogan stay).
const body = html.slice(html.indexOf("<body>"));
for (const m of body.matchAll(/<(button|h2|p|strong)\b([^>]*)>\s*([A-Za-z][^<]*)</g)) {
  if (m[3].trim() === "Make room for character") continue;
  assert.ok(m[2].includes("data-i18n"), "untranslated: " + m[3].trim());
}

const call = /(?:\btr|\bsetStatus|\bsay)\(\s*(?:"(?:status|composer-status)",\s*)?"((?:[^"\\\n]|\\.)*)"/g;
for (const file of ["scripts/kaeriten.js", "scripts/composerHandoff.js"]) {
  const js = read(file);
  for (const m of js.matchAll(call)) {
    const id = JSON.parse(`"${m[1]}"`);
    if (id !== "status" && id !== "composer-status") used.add(id); // element ids
  }
  assert.ok(!/new Error\("/.test(js), file + ": untranslated new Error()");
}
// Chosen between two literals, which the pattern above does not see.
used.add("Restored source marks ({n}).");
used.add("No kaeriten views found.");
used.add("Make room for character"); // the slogan, kept in English on purpose

const placeholders = (s) => (s.match(/\{\w+\}/g) || []).sort();
for (const lang of JSON.parse(read("translations/langs.json"))) {
  if (lang === "en-EN") continue;
  const table = JSON.parse(read(`translations/${lang}.json`));
  assert.deepStrictEqual([...used].filter((id) => !table[id]), [], lang + " is missing");
  assert.deepStrictEqual(Object.keys(table).filter((id) => !used.has(id)), [], lang + " unused");
  for (const id of used) assert.deepStrictEqual(placeholders(table[id]), placeholders(id), id);
}
console.log("translations: ok (" + used.size + " strings)");

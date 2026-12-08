/* global Office */

/**
 * UI translation. The English text is the key; French and Japanese live in
 * locales.js. The language follows Word's display language, or the browser's
 * before Office.js is up. tests/test_i18n.mjs fails on a missing translation.
 */

import { STRINGS } from "./locales.js";

export const LANGS = Object.freeze(["en", "fr", "ja"]);

export function uiLang() {
  let tag = "";
  try {
    tag = Office?.context?.displayLanguage || "";
  } catch {
    /* Office not loaded yet */
  }
  if (!tag && typeof navigator !== "undefined") tag = navigator.language || "";
  const short = String(tag).slice(0, 2).toLowerCase();
  return LANGS.includes(short) ? short : "en";
}

/** Marks a string that is translated later, with t(), where it is shown. */
export function N_(msgid) {
  return msgid;
}

/** @param {string} msgid English text, with {name} placeholders. */
export function t(msgid, vars, lang = uiLang()) {
  const row = STRINGS[msgid];
  const text = (row && row[lang]) || msgid;
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, name) =>
    name in vars ? String(vars[name]) : m
  );
}

/**
 * Translate the task pane markup. Elements carry data-i18n (text),
 * data-i18n-html (text with inline tags) and data-i18n-attr="title aria-label".
 * The English original is remembered, so this can run again once Office
 * reports its display language.
 */
export function translateDom(root = document) {
  const lang = uiLang();
  const squash = (s) => String(s || "").replace(/\s+/g, " ").trim();
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    el.mmText = el.mmText || squash(el.textContent);
    el.textContent = t(el.mmText, null, lang);
  });
  root.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.mmHtml = el.mmHtml || squash(el.innerHTML);
    el.innerHTML = t(el.mmHtml, null, lang);
  });
  root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.mmAttr = el.mmAttr || {};
    for (const name of el.getAttribute("data-i18n-attr").split(" ")) {
      el.mmAttr[name] = el.mmAttr[name] || el.getAttribute(name);
      el.setAttribute(name, t(el.mmAttr[name], null, lang));
    }
  });
  if (root.documentElement) root.documentElement.lang = lang;
}

/* global Office */

/**
 * Keyboard wording for messages: ⌘ on a Mac, Ctrl elsewhere (Windows).
 */

import { t } from "./i18n.js";
export function isMac() {
  try {
    const p = Office?.context?.platform;
    if (p === "Mac") return true;
    if (p === "PC") return false;
  } catch {
    /* Office not loaded yet */
  }
  // Word on the web, or before Office.js is up: go by the browser.
  try {
    return /Mac/i.test(navigator.platform || navigator.userAgent || "");
  } catch {
    return false;
  }
}

/** "⌘V" on a Mac, "Ctrl+V" elsewhere. */
export function shortcut(letter) {
  return isMac() ? `⌘${letter}` : `Ctrl+${letter}`;
}

/** How to quit Word, for hints. */
export function quitWordHint() {
  return isMac() ? t("quit Word (⌘Q)") : t("close Word");
}

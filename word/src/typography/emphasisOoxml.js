/**
 * Pure OOXML transforms for East Asian emphasis marks (`w:em` on run properties).
 * Works on the string returned by Range.getOoxml() / accepted by insertOoxml().
 */

import { t } from "../i18n.js";
import { styleToEmVal } from "./emphasisStyles.js";
import { setRunPropElement } from "./runPropsOoxml.js";

function emElement(emVal) {
  return `<w:em w:val="${emVal}"/>`;
}

/**
 * Set or replace `w:em` on every text run of the selection.
 * @param {string} ooxml
 * @param {string} emVal ST_Em: dot | comma | circle | underDot | none
 * @returns {string}
 */
export function setEmValInOoxml(ooxml, emVal) {
  const val = String(emVal || "").trim();
  if (!val) throw new Error(t("Missing emphasis value."));
  return setRunPropElement(ooxml, "em", emElement(val));
}

/** Apply a marinaMoji semantic style id. */
export function applyEmphasisStyleInOoxml(ooxml, styleId) {
  return setEmValInOoxml(ooxml, styleToEmVal(styleId));
}

/** Clear emphasis on every run (`w:em w:val="none"`). */
export function clearEmphasisInOoxml(ooxml) {
  return setEmValInOoxml(ooxml, "none");
}

/** True if the package already has a non-none emphasis mark. */
export function ooxmlHasEmphasis(ooxml) {
  if (typeof ooxml !== "string") return false;
  const re = /<w:em\b[^>]*\bw:val\s*=\s*["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(ooxml)) !== null) {
    if (m[1] && m[1].toLowerCase() !== "none") return true;
  }
  return false;
}

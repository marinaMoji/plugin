/**
 * Shared helpers for injecting / clearing elements inside text runs' w:rPr.
 *
 * Range.getOoxml() returns a whole package: styles, numbering and so on besides
 * the selected text. Only the document part is ever read or changed here.
 */

import { t } from "../i18n.js";

const DOCUMENT_PART =
  /(<pkg:part\b[^>]*pkg:name="\/word\/document\.xml"[^>]*>)([\s\S]*?)(<\/pkg:part>)/i;

// An innermost run (ruby nests runs inside a run).
const RUN =
  /(<w:r(?:\s[^>]*?)?(?<!\/)>)((?:(?!<w:r[\s>]|<\/w:r>)[\s\S])*)(<\/w:r>)/g;

const HAS_TEXT = /<w:(?:t|sym)[\s/>]/;

/** Apply |fn| to the document part (or to a bare fragment without a package). */
function mapDocumentPart(ooxml, fn) {
  if (DOCUMENT_PART.test(ooxml)) {
    return ooxml.replace(DOCUMENT_PART, (_m, open, xml, close) => open + fn(xml) + close);
  }
  return fn(ooxml);
}

function elementRe(name) {
  return new RegExp(`<w:${name}\\b[^>]*?(?:\\/>|>\\s*<\\/w:${name}>)`, "gi");
}

function setInRunBody(body, name, elementXml) {
  const withNewProps = `<w:rPr>${elementXml}</w:rPr>`;
  if (/<w:rPr\s*\/>/.test(body)) {
    return body.replace(/<w:rPr\s*\/>/, () => withNewProps);
  }
  const open = /<w:rPr(?:\s[^>]*)?>/.exec(body);
  if (!open) return withNewProps + body;

  // A tracked formatting change records the old properties: leave those alone.
  const change = body.indexOf("<w:rPrChange");
  const head = change < 0 ? body : body.slice(0, change);
  const tail = change < 0 ? "" : body.slice(change);
  if (elementRe(name).test(head)) {
    return head.replace(elementRe(name), () => elementXml) + tail;
  }
  const at = open.index + open[0].length;
  return head.slice(0, at) + elementXml + head.slice(at) + tail;
}

/**
 * Replace or inject a run-property element on every text run.
 * @param {string} ooxml
 * @param {string} localName e.g. "eastAsianLayout" or "fitText" (no prefix)
 * @param {string|null} elementXml full element e.g. `<w:eastAsianLayout w:vert="1"/>`,
 *   or null to remove the element entirely
 */
export function setRunPropElement(ooxml, localName, elementXml) {
  if (typeof ooxml !== "string" || !ooxml) {
    throw new Error(t("OOXML package is empty."));
  }
  const name = String(localName || "").trim();
  if (!name) throw new Error(t("Missing run property name."));

  return mapDocumentPart(ooxml, (xml) => {
    // Removal also covers paragraph marks.
    if (!elementXml) return xml.replace(elementRe(name), "");
    return xml.replace(RUN, (match, open, body, close) =>
      HAS_TEXT.test(body) ? open + setInRunBody(body, name, elementXml) + close : match
    );
  });
}

/** True if any text run has `<w:localName ...>` matching attrRegex (optional). */
export function ooxmlHasRunProp(ooxml, localName, attrRegex = null) {
  if (typeof ooxml !== "string") return false;
  const part = DOCUMENT_PART.exec(ooxml);
  const xml = part ? part[2] : ooxml;
  for (const [, , body] of xml.matchAll(RUN)) {
    if (!HAS_TEXT.test(body)) continue;
    const re = new RegExp(`<w:${localName}\\b([^>]*)>`, "gi");
    for (const [, attrs] of body.matchAll(re)) {
      if (!attrRegex || attrRegex.test(attrs || "")) return true;
    }
  }
  return false;
}

/** ST_OnOff-ish: Word accepts on/1/true. */
export function onOff(value) {
  return value ? "1" : "0";
}

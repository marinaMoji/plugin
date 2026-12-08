/**
 * Group ruby via OOXML `w:ruby` (Phonetic Guide).
 */

import { t } from "../i18n.js";
import { escapeXml, wrapOoxmlPackage } from "../wordOoxml.js";
import { ooxmlHasWarichu } from "./eastAsianLayoutOoxml.js";

/**
 * Word's ST_RubyAlign. `distributeSpace` is the JIS 1:2:1 spacing: the reading
 * is centred on the base and spread across it when it is shorter. (`left`
 * puts it at the top of the base in vertical text.)
 */
export const RUBY_ALIGN = "distributeSpace";

/** Run properties that the ruby sets itself, or that must not follow the base. */
const DROPPED_RPR = [
  "sz",
  "szCs",
  "position",
  "vertAlign",
  "eastAsianLayout",
  "fitText",
  "em",
  "rPrChange",
];

function decodeXml(text) {
  return String(text)
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&amp;/g, "&");
}

/** The main document part of a getOoxml() package (or the string itself). */
function documentPart(ooxml) {
  const s = String(ooxml || "");
  const m =
    /<pkg:part\b[^>]*pkg:name="\/word\/document\.xml"[^>]*>([\s\S]*?)<\/pkg:part>/i.exec(
      s
    );
  return m ? m[1] : s;
}

function textOfRuns(xml) {
  let out = "";
  const re = /<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/gi;
  let m;
  while ((m = re.exec(xml)) !== null) out += decodeXml(m[1]);
  return out;
}

/**
 * Plain base text of a selection, reading ruby bases instead of readings.
 * Word on Windows shows ruby as a field and reports Range.text as empty, so
 * Modify cannot rely on the selection text.
 */
export function rubyBaseTextFromOoxml(ooxml) {
  return textOfRuns(documentPart(unwrapRubyInOoxml(ooxml)));
}

/**
 * Inner XML of the base text's run properties (fonts, colour, …) without the
 * size and layout properties the ruby sets itself. "" when there are none.
 */
export function baseRunPropsFromOoxml(ooxml) {
  const doc = documentPart(ooxml);
  const base = /<w:rubyBase\b[^>]*>([\s\S]*?)<\/w:rubyBase>/i.exec(doc);
  const scope = base ? base[1] : doc.replace(/<w:rt\b[\s\S]*?<\/w:rt>/gi, "");
  const runRe = /<w:r(?:\s[^>]*)?>((?:(?!<\/w:r>)[\s\S])*?)<\/w:r>/gi;
  let m;
  while ((m = runRe.exec(scope)) !== null) {
    if (!/<w:t[\s>]/i.test(m[1])) continue;
    const rpr = /<w:rPr(?:\s[^>]*)?>([\s\S]*?)<\/w:rPr>/i.exec(m[1]);
    if (!rpr) return "";
    // A tracked-change record nests its own w:rPr, which the match above
    // cuts in half; drop it from its start.
    let inner = rpr[1].replace(/<w:rPrChange\b[\s\S]*$/i, "");
    for (const name of DROPPED_RPR) {
      inner = inner
        .replace(new RegExp(`<w:${name}\\b[^>]*?\\/>`, "gi"), "")
        .replace(new RegExp(`<w:${name}\\b[^>]*>[\\s\\S]*?<\\/w:${name}>`, "gi"), "");
    }
    return inner.trim();
  }
  return "";
}

/**
 * Build a replace package: one group-ruby over baseText with reading.
 * @param {string} baseText
 * @param {string} reading
 * @param {{ basePt?: number, runProps?: string }} [opts] runProps: inner
 *   w:rPr XML of the original base (fonts etc.), kept on base and reading.
 */
export function buildRubyReplaceOoxml(baseText, reading, opts = {}) {
  const base = String(baseText || "");
  const rt = String(reading || "").trim();
  if (!base) throw new Error(t("Ruby base text is empty."));
  if (!rt) throw new Error(t("Ruby reading is empty."));

  const basePt = Number(opts.basePt) > 0 ? Number(opts.basePt) : 12;
  const baseHalf = Math.max(2, Math.round(basePt * 2));
  // Conventional ruby ~50% of base.
  const rubyHalf = Math.max(2, Math.round(baseHalf * 0.5));
  const raise = Math.max(rubyHalf, Math.round(baseHalf * 0.5) + rubyHalf);
  const keep = String(opts.runProps || "");

  const inner = `<w:ruby>
  <w:rubyPr>
    <w:rubyAlign w:val="${RUBY_ALIGN}"/>
    <w:hps w:val="${rubyHalf}"/>
    <w:hpsRaise w:val="${raise}"/>
    <w:hpsBaseText w:val="${baseHalf}"/>
    <w:lid w:val="ja-JP"/>
  </w:rubyPr>
  <w:rt>
    <w:r>
      <w:rPr>${keep}<w:sz w:val="${rubyHalf}"/><w:szCs w:val="${rubyHalf}"/></w:rPr>
      <w:t xml:space="preserve">${escapeXml(rt)}</w:t>
    </w:r>
  </w:rt>
  <w:rubyBase>
    <w:r>
      <w:rPr>${keep}<w:sz w:val="${baseHalf}"/><w:szCs w:val="${baseHalf}"/></w:rPr>
      <w:t xml:space="preserve">${escapeXml(base)}</w:t>
    </w:r>
  </w:rubyBase>
</w:ruby>`;

  return wrapOoxmlPackage(inner);
}

/**
 * Flatten every `w:ruby` to its `w:rubyBase` runs (drop readings).
 * Works on a getOoxml() package string.
 */
export function unwrapRubyInOoxml(ooxml) {
  if (typeof ooxml !== "string" || !ooxml) {
    throw new Error(t("OOXML package is empty."));
  }
  const baseOf = (inner) => {
    const base = /<w:rubyBase\b[^>]*>([\s\S]*?)<\/w:rubyBase>/i.exec(inner);
    // Fallback: drop ruby wrapper entirely if base missing.
    return base ? base[1] : "";
  };
  // In real documents (Word on Windows in particular) w:ruby is a child of a
  // w:r. Replacing only the w:ruby would leave runs nested in a run, which Word
  // drops, so the ruby stays. Replace the whole wrapping run first.
  const wrapped =
    /<w:r(?:\s[^>]*)?>\s*(?:<w:rPr(?:\s[^>]*)?>(?:(?!<\/w:rPr>)[\s\S])*<\/w:rPr>\s*)?<w:ruby\b[^>]*>((?:(?!<\/w:ruby>)[\s\S])*)<\/w:ruby>\s*<\/w:r>/gi;
  return ooxml
    .replace(wrapped, (_whole, inner) => baseOf(inner))
    .replace(/<w:ruby\b[^>]*>((?:(?!<\/w:ruby>)[\s\S])*)<\/w:ruby>/gi, (_w, inner) =>
      baseOf(inner)
    );
}

export function assertRubyApplyAllowed(ooxml) {
  if (ooxmlHasWarichu(ooxml)) {
    throw new Error(t("This selection is warichū. Remove warichū first — nesting ruby is unreliable."));
  }
}

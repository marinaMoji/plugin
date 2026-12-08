/* global Word */

/**
 * Group ruby Apply / Remove for Word.
 */

import { t } from "../i18n.js";
import { wordEnumsReady, W } from "../wordEnums.js";
import {
  buildRubyReplaceOoxml,
  unwrapRubyInOoxml,
  rubyBaseTextFromOoxml,
  baseRunPropsFromOoxml,
  assertRubyApplyAllowed,
} from "./rubyOoxml.js";
import { ooxmlHasRuby } from "./eastAsianLayoutOoxml.js";
import {
  wordRun,
  selectionTextIsEmpty,
  patchSelectionOoxml,
} from "./wordHostOps.js";

/** Base size (pt) recorded on an existing ruby, or null. */
function existingRubyBasePt(ooxml) {
  const m = /<w:hpsBaseText\b[^>]*w:val="(\d+)"/i.exec(ooxml || "");
  return m ? Number(m[1]) / 2 : null;
}

/**
 * Apply ruby, or replace the reading of a ruby that is already there.
 * @param {string} reading furigana / reading text
 */
export async function runApplyRuby(reading) {
  const rt = String(reading || "").trim();
  if (!rt) {
    throw new Error(t("Enter a ruby reading first."));
  }

  await wordRun(async (context) => {
    if (!wordEnumsReady()) {
      throw new Error(t("Word API still loading."));
    }
    const sel = context.document.getSelection();
    sel.load("text");
    sel.font.load("size");
    await context.sync();
    const pkg = sel.getOoxml();
    await context.sync();
    const ooxml = pkg.value || "";
    // Word on Windows shows ruby as a field: selecting it reports empty text,
    // so take the base from the OOXML whenever the selection already has ruby.
    const hasRuby = ooxmlHasRuby(ooxml);
    const baseText = hasRuby ? rubyBaseTextFromOoxml(ooxml) : sel.text || "";
    if (selectionTextIsEmpty(baseText)) {
      throw new Error(t("Select the base text that should receive a ruby reading."));
    }
    assertRubyApplyAllowed(ooxml);
    // On a ruby the selection mixes base and reading sizes; use the recorded base.
    const selPt =
      sel.font && typeof sel.font.size === "number" && sel.font.size > 0
        ? sel.font.size
        : null;
    const basePt =
      (hasRuby && existingRubyBasePt(ooxml)) || selPt || 12;
    const replacement = buildRubyReplaceOoxml(baseText.replace(/\r/g, ""), rt, {
      basePt,
      runProps: baseRunPropsFromOoxml(ooxml),
    });
    sel.insertOoxml(replacement, W.insertReplace());
    await context.sync();
  });

  return t("Applied ruby.");
}

export async function runRemoveRuby() {
  let found = false;
  await patchSelectionOoxml(({ ooxml }) => {
    if (!ooxmlHasRuby(ooxml)) {
      throw new Error(t("No ruby found in the selection. Select the base text (or a range that includes the ruby)."));
    }
    found = true;
    return unwrapRubyInOoxml(ooxml);
  }, {
    // Ruby shows as a field on Windows and its selection text reads as empty;
    // the OOXML check above decides instead.
    allowEmpty: true,
  });
  return found ? t("Removed ruby.") : t("Done.");
}

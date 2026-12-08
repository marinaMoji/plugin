/**
 * Jidori (字取り) — Word native Fit Text (`w:fitText`).
 */

import { t } from "../i18n.js";
import {
  countGraphemes,
  fitTextTwipsForCells,
  initialN,
} from "./jidoriMath.js";
import {
  applyFitTextInOoxml,
  clearFitTextInOoxml,
} from "./jidoriOoxml.js";
import { ooxmlHasWarichu } from "./eastAsianLayoutOoxml.js";
import { patchSelectionOoxml } from "./wordHostOps.js";

/**
 * Word treats neighbouring runs with the same fitText id as one region, so each
 * Apply needs its own.
 */
function newFitTextId() {
  return 1 + Math.floor(Math.random() * 0x7ffffffe);
}

/**
 * @param {number} nCells target fullwidth cells
 */
export async function runApplyJidori(nCells) {
  const n = Math.floor(Number(nCells));
  if (!Number.isFinite(n) || n < 1) {
    throw new Error(t("Enter a target width of at least 1 cell."));
  }
  if (n > 40) {
    throw new Error(t("Target is too large (try 40 cells or fewer)."));
  }

  let graphemes = 0;
  await patchSelectionOoxml(
    ({ text, ooxml, fontSize }) => {
      graphemes = countGraphemes(String(text).replace(/\s+/g, ""));
      if (graphemes < 1) {
        throw new Error(t("Select the characters to fit."));
      }
      if (ooxmlHasWarichu(ooxml)) {
        throw new Error(t("This selection is warichū. Remove warichū before applying jidori (Word ignores eastAsianLayout when fitText is present)."));
      }
      const twips = fitTextTwipsForCells(n, fontSize || 12);
      return applyFitTextInOoxml(ooxml, twips, newFitTextId());
    },
    { loadFontSize: true }
  );

  return graphemes === 1
    ? t("Applied jidori (fit to {n} cells; 1 grapheme).", { n })
    : t("Applied jidori (fit to {n} cells; {count} graphemes).", {
        n,
        count: graphemes,
      });
}

export async function runRemoveJidori() {
  await patchSelectionOoxml(({ ooxml }) => clearFitTextInOoxml(ooxml), {});
  return t("Removed Fit Text / jidori on the selection.");
}

export { countGraphemes, initialN, fitTextTwipsForCells };

/**
 * Tate-chū-yoko (縦中横) — Word `w:eastAsianLayout w:vert`.
 */

import {
  applyTatechuyokoInOoxml,
  clearEastAsianLayoutInOoxml,
  ooxmlHasWarichu,
  ooxmlHasRuby,
} from "./eastAsianLayoutOoxml.js";
import {
  classifySelection,
  OK,
  CONFIRM,
  REFUSE,
} from "./tatechuyokoPolicy.js";
import { patchSelectionOoxml, wordRun } from "./wordHostOps.js";

/**
 * @param {{ confirm?: (msg: string) => boolean|Promise<boolean> }} [hooks]
 *   confirm: asks the user to go ahead with a longer-than-usual selection.
 *   Word add-ins block window.confirm (it returns false at once on Windows),
 *   so the task pane passes its own in-pane confirmation. Without a hook the
 *   answer is "no".
 */
export async function runApplyTatechuyoko(hooks = {}) {
  const confirmFn =
    typeof hooks.confirm === "function" ? hooks.confirm : async () => false;

  // Classify first and ask outside Word.run, so the document is not held
  // while the user decides.
  let text = "";
  await wordRun(async (context) => {
    const sel = context.document.getSelection();
    sel.load("text");
    await context.sync();
    text = sel.text || "";
  });

  const decision = classifySelection(text);
  if (decision.verdict === REFUSE) {
    throw new Error(decision.message_en || "Cannot apply tate-chū-yoko.");
  }
  if (decision.verdict === CONFIRM) {
    if (!(await confirmFn(decision.message_en))) {
      throw new Error("Cancelled.");
    }
  }

  let applied = false;
  await patchSelectionOoxml(
    ({ text: current, ooxml }) => {
      if (current !== text) {
        throw new Error("The selection changed. Select the text again, then Apply.");
      }
      if (ooxmlHasWarichu(ooxml)) {
        throw new Error(
          "This selection is warichū. Remove warichū first — Word cannot combine both."
        );
      }
      if (ooxmlHasRuby(ooxml)) {
        throw new Error(
          "This selection has ruby. Remove ruby first, or apply tate-chū-yoko to a separate span."
        );
      }
      applied = true;
      return applyTatechuyokoInOoxml(ooxml);
    },
    {}
  );

  if (!applied) return "Done.";
  return "Applied tate-chū-yoko (visible in vertical text).";
}

export async function runRemoveTatechuyoko() {
  await patchSelectionOoxml(({ ooxml }) => clearEastAsianLayoutInOoxml(ooxml), {});
  return "Removed tate-chū-yoko / East Asian layout on the selection.";
}

export { classifySelection, OK, CONFIRM, REFUSE };

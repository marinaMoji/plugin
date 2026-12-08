/* global Office, Word */

/**
 * Insert a composed-character SVG produced by marinaMoji's character composer.
 *
 * Flow:
 *  1. User opens the character composer from the marinaMoji toolbar.
 *  2. Builds an unencoded structure and clicks Insert (SVG → clipboard).
 *  3. This button reads the clipboard and inserts via XmlSvg (desktop Word).
 */

import { t as tr } from "./i18n.js";
import { isXmlSvgSupported } from "./wordSvgSpike.js";
import { W } from "./wordEnums.js";
import { shortcut } from "./platform.js";

export const COMPOSED_TITLE = "marinaMoji composed character";
const COMPOSED_TAG = "MARINAMOJI:ids=";

/**
 * Is this one of ours? The add-in titles its pictures; the composer, which
 * inserts straight into Word through AppleScript, can only set the alternative
 * text, so that carries the tag too.
 */
export function isComposedPicture(pic) {
  return (
    pic.altTextTitle === COMPOSED_TITLE ||
    String(pic.altTextDescription || "").includes(COMPOSED_TAG)
  );
}

// The drawing fills its square; a font's ink is a little smaller and hangs a
// little below the baseline. Same values as the ONLYOFFICE plugin, measured
// against Arial/Mincho text there.
export const INK_SCALE = 1.0;
export const DROP_EM = 0.19;

/** Picture size (pt, square) and Font.position (pt) for text of |hostPt|. */
export function composedMetrics(hostPt) {
  return { sizePt: hostPt * INK_SCALE, shiftPt: -hostPt * DROP_EM };
}

function looksLikeSvg(text) {
  if (!text || typeof text !== "string") return false;
  const t = text.trim();
  return t.startsWith("<svg") || t.includes("<svg");
}

/**
 * Read the composer's output from the clipboard.
 * @returns {Promise<{ svg: string|null, text: string|null, readable: boolean }>}
 *   readable is false when Word refused the pane access (always on Windows).
 */
async function readClipboard() {
  let readable = false;
  // Prefer the MIME type the Qt composer sets.
  try {
    if (navigator.clipboard?.read) {
      const items = await navigator.clipboard.read();
      readable = true;
      for (const item of items) {
        if (item.types.includes("image/svg+xml")) {
          const blob = await item.getType("image/svg+xml");
          const text = await blob.text();
          if (looksLikeSvg(text)) return { svg: text, text: null, readable };
        }
      }
    }
  } catch (err) {
    console.warn("marinaMoji: clipboard.read failed", err);
  }
  try {
    if (navigator.clipboard?.readText) {
      const text = await navigator.clipboard.readText();
      readable = true;
      if (looksLikeSvg(text)) return { svg: text.trim(), text: null, readable };
      return { svg: null, text: text || null, readable };
    }
  } catch (err) {
    console.warn("marinaMoji: clipboard.readText failed", err);
  }
  return { svg: null, text: null, readable };
}

/** Up to a few characters on one line: an encoded character from the composer. */
function looksLikeEncodedChars(text) {
  const t = String(text || "").trim();
  if (!t || /[\r\n<]/.test(t)) return false;
  return [...t].length <= 8;
}

/** Insert plain text at the caret (encoded characters have no drawing). */
async function insertPlainTextAtCaret(text) {
  const t = String(text).trim();
  await Word.run(async (context) => {
    const sel = context.document.getSelection();
    const inserted = sel.insertText(t, W.insertReplace());
    inserted.select("End");
    await context.sync();
  });
  return tr("Inserted {text} as text (an encoded character needs no drawing).", { text: t });
}

async function selectionFontSizePt() {
  let size = 12;
  await Word.run(async (context) => {
    const sel = context.document.getSelection();
    sel.font.load("size");
    await context.sync();
    if (Number.isFinite(sel.font.size) && sel.font.size > 0) {
      size = sel.font.size;
    }
  });
  return size;
}

function setSelectedSvg(svgString, imageWidthPt) {
  return new Promise((resolve, reject) => {
    const opts = { coercionType: Office.CoercionType.XmlSvg };
    if (Number.isFinite(imageWidthPt) && imageWidthPt > 0) {
      opts.imageWidth = imageWidthPt;
      opts.imageHeight = imageWidthPt;
    }
    Office.context.document.setSelectedDataAsync(svgString, opts, (result) => {
      if (result.status === Office.AsyncResultStatus.Succeeded) {
        resolve(result);
      } else {
        const err = result.error || {};
        reject(
          new Error(
            err.message ||
              tr("XmlSvg insert failed ({code})", {
                code: err.code || result.status || "?",
              })
          )
        );
      }
    });
  });
}

function idsFromSvg(svg) {
  const m = /aria-label="([^"]+)"/.exec(svg) || /<title>([^<]+)<\/title>/.exec(svg);
  return m ? m[1] : "composed";
}

/** Inline pictures of the caret's paragraph: before the caret, selected, total. */
async function countPicturesAtCaret() {
  try {
    let counts = null;
    await Word.run(async (context) => {
      const sel = context.document.getSelection();
      const para = sel.paragraphs.getFirst();
      const before = para
        .getRange(W.rangeStart())
        .expandTo(sel.getRange(W.rangeStart()));
      const lists = [before, sel, para].map((r) => r.inlinePictures);
      lists.forEach((list) => list.load("items"));
      await context.sync();
      const [b, s, total] = lists.map((list) => list.items.length);
      counts = { before: b, selected: s, total };
    });
    return counts;
  } catch (err) {
    console.warn("marinaMoji: could not count the pictures", err);
    return null;
  }
}

/**
 * Where the picture just inserted sits among its paragraph's pictures, or -1
 * when that cannot be told for certain (it then must be left alone: the others
 * may be the user's figures, or kaeriten whose marks live in the alt text).
 */
export function newPictureIndex(counts, totalAfter) {
  if (!counts || totalAfter !== counts.total - counts.selected + 1) return -1;
  return counts.before;
}

async function tagInsertedPicture(idsLabel, hostPt, counts) {
  try {
    await Word.run(async (context) => {
      const paraPics = context.document
        .getSelection()
        .paragraphs.getFirst().inlinePictures;
      paraPics.load("items/altTextDescription");
      await context.sync();
      const index = newPictureIndex(counts, paraPics.items.length);
      const pic = paraPics.items[index];
      if (!pic || String(pic.altTextDescription || "").includes("MARINAMOJI:")) {
        console.warn("marinaMoji: could not find the picture just inserted");
        return;
      }
      pic.altTextTitle = COMPOSED_TITLE;
      pic.altTextDescription = `MARINAMOJI:ids=${idsLabel}`;
      await context.sync();
      try {
        // XmlSvg's imageWidth/Height are not reliably points (the picture came
        // out at 75%), so set the size in points here.
        const { sizePt, shiftPt } = composedMetrics(hostPt);
        pic.load("width,height");
        await context.sync();
        const aspect = pic.height > 0 ? pic.width / pic.height : 1;
        pic.lockAspectRatio = false;
        pic.height = sizePt;
        pic.width = sizePt * aspect;
        pic.getRange(W.rangeWhole()).font.position = shiftPt;
        await context.sync();
      } catch (err) {
        console.warn("marinaMoji: could not set baseline position", err);
      }
    });
  } catch (err) {
    console.warn("marinaMoji: could not tag the composed picture", err);
  }
}

/**
 * Resize every composed-character picture to the font size of the text it sits
 * in (aspect kept) and re-apply its baseline position. Returns how many changed.
 */
export async function refreshComposedCharacters(context) {
  const bodies = [context.document.body];
  try {
    const sections = context.document.sections;
    sections.load("items");
    await context.sync();
    for (const section of sections.items) {
      for (const kind of ["Primary", "FirstPage", "EvenPages"]) {
        bodies.push(section.getHeader(kind), section.getFooter(kind));
      }
    }
  } catch {
    /* headers and footers are optional on some hosts */
  }
  try {
    const notes = [
      context.document.body.footnotes,
      context.document.body.endnotes,
    ];
    notes.forEach((n) => n.load("items"));
    await context.sync();
    for (const list of notes) for (const note of list.items) bodies.push(note.body);
  } catch {
    /* footnotes need WordApi 1.5 */
  }

  const lists = bodies.map((body) => {
    const pics = body.inlinePictures;
    pics.load("items/altTextTitle,items/altTextDescription,items/width,items/height");
    return pics;
  });
  try {
    await context.sync();
  } catch {
    return refreshInBody(context, context.document.body);
  }
  const mine = [];
  for (const pics of lists) {
    for (const p of pics.items) if (isComposedPicture(p)) mine.push(p);
  }
  return resizeComposed(context, mine);
}

async function refreshInBody(context, body) {
  const pics = body.inlinePictures;
  pics.load("items/altTextTitle,items/altTextDescription,items/width,items/height");
  await context.sync();
  return resizeComposed(context, pics.items.filter(isComposedPicture));
}

async function resizeComposed(context, mine) {
  if (!mine.length) return 0;
  const ranges = mine.map((p) => {
    const r = p.getRange(W.rangeWhole());
    r.font.load("size,position");
    return r;
  });
  await context.sync();
  let count = 0;
  mine.forEach((pic, i) => {
    const hostPt = ranges[i].font.size;
    if (!Number.isFinite(hostPt) || hostPt <= 0 || !pic.height) return;
    const { sizePt, shiftPt } = composedMetrics(hostPt);
    const aspect = pic.width / pic.height;
    const same =
      Math.abs(pic.height - sizePt) < 0.1 &&
      Math.abs(ranges[i].font.position - shiftPt) < 0.1;
    if (same) return;
    pic.lockAspectRatio = false;
    pic.height = sizePt;
    pic.width = sizePt * aspect;
    ranges[i].font.position = shiftPt;
    count++;
  });
  await context.sync();
  return count;
}

/**
 * Insert clipboard SVG from the character composer at the caret.
 */
export async function runInsertComposedCharacter() {
  if (!isXmlSvgSupported()) {
    return tr(
      "Composed SVG needs Word desktop (ImageCoercion 1.2). Word on the web cannot insert SVG this way."
    );
  }

  const { svg, text, readable } = await readClipboard();
  if (svg) return insertComposedSvgText(svg);
  if (looksLikeEncodedChars(text)) return insertPlainTextAtCaret(text);
  if (readable) {
    return tr(
      "The clipboard has no composed drawing. Click Insert in the character composer first. (An encoded character can simply be pasted into the document with {paste}.)",
      { paste: shortcut("V") }
    );
  }
  return pasteBoxMessage();
}

/** Asks for a manual paste; the task pane opens its paste box on this message. */
export function pasteBoxMessage() {
  return tr(
    "Word did not let the pane read the clipboard. Click Insert in the composer, then press {paste} in the paste box below. An encoded character can also be pasted straight into the document with {paste}.",
    { paste: shortcut("V") }
  );
}

export function notADrawingMessage() {
  return tr(
    "That is not a composed drawing. Click Insert in the character composer, then paste."
  );
}

/** Insert |svg| (text) at the caret; used by the button and by the paste box. */
export async function insertComposedSvgText(svg) {
  if (!looksLikeSvg(svg)) {
    // The composer copies an encoded character as plain text.
    if (looksLikeEncodedChars(svg)) return insertPlainTextAtCaret(svg);
    return notADrawingMessage();
  }
  svg = svg.trim();
  const hostPt = await selectionFontSizePt();
  const counts = await countPicturesAtCaret();
  await setSelectedSvg(svg, composedMetrics(hostPt).sizePt);
  const ids = idsFromSvg(svg);
  await tagInsertedPicture(ids, hostPt, counts);
  return tr("Inserted composed character ({ids}) at ~{size} pt.", {
    ids,
    size: hostPt,
  });
}

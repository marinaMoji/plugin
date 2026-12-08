# Changelog — marinaMoji (Word)

Version history for the Microsoft Word add-in (Kaeriten pane).

## Unreleased

* **Ribbon:** a command that fails now says why in a small dialog.
* **Copy plain** keeps paragraph breaks.
* **Copy plain** no longer swallows a real 一, 上, 下… that follows a rendered mark.
* **Composed characters:** an insert only tags and resizes the picture it just
  made, never another picture in the paragraph or document.
* **Warichū, tate-chū-yoko, jidori, emphasis:** only the selected text is changed,
  not the paragraph mark or the document styles.
* **Jidori:** each Apply has its own Fit Text id, so neighbouring spans stay separate.
* **French and Japanese:** the task pane, its status and error messages, the
  update banner and the ribbon labels follow Word's display language; they were
  English only. Strings are in `src/locales.js` (`tests/test_i18n.mjs` fails on a
  missing one). Ribbon labels come from the manifest, so they change only once
  the new manifest is installed.
* **Ribbon (Windows and Mac):** Render, Unrender and Copy plain did nothing. The
  command file called `Office.onReady` before office.js had loaded, which threw
  and stopped the handlers from being registered.
* **Ruby:** Remove and re-Apply (change the reading) work on Windows, where Word
  shows ruby as a field and reports the selected text as empty; the base is now
  read from the document's OOXML. The reading is centred and spread 1:2:1
  (`distributeSpace`) instead of top/left-aligned, and the base keeps its font.
* **Tate-chū-yoko:** 3–4 character selections are confirmed in the pane.
  `window.confirm` is blocked in Word add-ins, so they always came out "Cancelled."
* **Characters:** messages say Ctrl on Windows and ⌘ on Mac. Insert composed (and
  the paste box) inserts an encoded character from the composer as plain text,
  and the clipboard message explains that encoded characters can be pasted directly.

## 0.1.7 - 2026-10-29

* **Task-pane redesign:** single compact panel (no tabs). Inputs sit beside
  Apply/Remove (emphasis mark, ruby reading, jidori cells, compound checkbox).
  marinaMoji brand tokens, ⓘ help, scope line, status strip. Dev spike removed
  from the UI (underlying spike code still in the package for now).

## 0.1.6 - 2026-10-29

* **Japanese typography toolkit (Word):** task-pane Apply/Remove for warichū
  (`w:eastAsianLayout` combine), tate-chū-yoko (`vert`), emphasis (`w:em`),
  group ruby (`w:ruby`), and jidori / Fit Text (`w:fitText`). Selection policies
  follow the LibreOffice extension (whole-paragraph warichū refuse; tate length
  gates; ruby/warichū nesting refuse).
* Unit tests: `tests/test_typography.mjs`.

## 0.1.5 - 2026-10-29

* **Emphasis marks (圏点・傍点):** Apply / Remove on the selection via OOXML `w:em`.
  Styles: black sesame (`comma`, default), open circle, dot. LibreOffice’s filled
  disc has no Word twin, so it is not listed. Optional “remember as document default”
  uses Word document settings (`marinaMoji.Typography.EmphasisDefault`).
* Task pane section **Emphasis (圏点)** under Format / before Copy.

## 0.1.4 - 2026-10-29

* Composed drawings are sized to 1.0 × the font size (was 0.94, which looked small
  next to Mincho text) and lowered 0.19 em so they sit on the baseline. Same rule as
  the LibreOffice and ONLYOFFICE plugins and the composer's direct insert.
* **Render** now also resizes the drawings the composer inserted (tagged
  `MARINAMOJI:ids=…`), so a change of font or size is followed; it covers the body,
  headers and footers, and footnotes and endnotes.
* The pane has a **paste box** for when Word refuses clipboard access (it does, in
  its add-in webview): paste the composer's drawing there to insert it.
* macOS: Insert in the marinaMoji composer (v0.0.19+) can put the drawing straight into
  Word at the cursor through AppleScript, tagged so Render can resize it. Allow the
  composer to control Word the first time macOS asks. Awaiting a full test (#11).
* Install on Mac: macOS blocks Terminal from writing into Word's `wef` folder, so the
  install scripts and the Mac installer now stage the manifest on the Desktop and open
  Finder for a drag when the copy is refused; the instructions in the README, the release
  `INSTALL.txt` and the docs say so, and warn that `manifest.xml` is the dev manifest
  (`127.0.0.1:3000`) that shows "Erreur relative au complément".
* Windows: untested (#12).

### Insert composed character (SVG from the marinaMoji composer)

Desktop Word can insert a vector drawing for IDS structures that have no
Unicode code point. Flow: open the **character composer** from the marinaMoji
toolbar → build an unencoded layout → **Insert** (SVG on the clipboard) →
Kaeriten pane **Insert composed character**. Uses `Office.CoercionType.XmlSvg`
(ImageCoercion 1.2; Mac/Windows desktop, not Word on the web). Sized to the
selection font; alt text `MARINAMOJI:ids=…`. A hard-coded `⿰言某` control
remains under **Dev spike** for API smoke tests.

XmlSvg insert verified on Word for Mac; composer-side SVG needs a rebuilt
Character Composer app. LibreOffice / ONLYOFFICE paths not started.

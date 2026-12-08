# Changelog — marinaMoji (LibreOffice)

Version history for the Writer extension (`MarinaMojiKaeriten.oxt`).
Version numbers match `marinamoji_kaeriten/description.xml`.

## Unreleased

* **Selection:** Render and Unrender act on the selection only (text, table cells,
  or a clicked view). Before, they changed the whole document.
* **Tables:** Render formats marks inside table cells, and Copy plain includes them.
* **Undo:** one Render, Unrender or vertical-writing toggle is one Undo step.
* **French and Japanese:** dialogs and messages for warichū, tate-chū-yoko,
  ruby, emphasis and jidori, the Render, Unrender, vertical-page and Copy plain
  toolbar titles, and the English details in the typography report follow
  LibreOffice's language. Strings are in `marinamoji_l10n.py`.
* **Windows/Linux toolbar theme:** listen on the document frame's StyleSettings
  (not a synthetic child window, which never saw Appearance updates on Windows).
  If FaceColor is missing, fall back to the Appearance config value, then on
  Windows to the OS `AppsUseLightTheme` setting.

## 0.3.37 - 2026-11-01

* **Toolbar icons follow light and dark mode.** A startup job watches the
  application's appearance and swaps the toolbar icons for a dark set (in
  memory only; nothing is written to the profile). It works with LibreOffice
  set to Automatic, Light or Dark. Verified on macOS and Windows; Linux/Windows
  listen on the document frame (see Unreleased).
* **Sharper icons:** the logo icon is rescaled to the same 24-unit box as the
  other icons, and the page writing-mode icon draws its H and V as paths
  instead of text.

## 0.3.36 - 2026-10-30

* **Character composer no longer inserts a Unicode character twice** (issue
  marinaMoji#102). The input method types the character, and the extension also
  inserted the composer's `.txt` result. The extension now waits four seconds
  and only inserts a result that is still there, i.e. one the input method did
  not deliver. The Linux input method removes the file once it has committed it.

## 0.3.35 - 2026-10-29

* **Tables, footnotes, headers and frames:** ruby, warichū, tate-chū-yoko,
  emphasis, jidori and the inspector now work on a selection that lives in
  those texts, not only in the body.
* **Ruby:** Remove stops at a change of reading, so adjacent words are no
  longer cleared together; selecting several words removes each. Apply is
  refused on tate-chū-yoko and on selections spanning paragraphs.
* **Warichū:** Apply is refused on tate-chū-yoko and across paragraphs.
* **Jidori:** accepts 々 〆 〇 and common CJK punctuation; rejects halfwidth
  katakana; ideographic variation selectors and combining marks count as part
  of their base character.
* **Tate-chū-yoko:** letter/digit pairs such as A4 and 5G are recommended, and
  the caret finds them.
* **Emphasis menu:** an error while applying no longer opens a second dialog;
  menu and dialogs follow the UI language (English, Japanese, French).
* **Inspector:** thousands commas and Western parentheses around plain ASCII
  (2020), (1) are no longer reported; the URL exemption applies only near the
  URL; the tate-chū-yoko flag requires fit-to-line.
* **Toolbar logo:** SVG icons are built without a fixed width/height so the
  logo renders sharp.
* Rolls up 0.3.15–0.3.34 (warichū, ruby, emphasis marks, tate-chū-yoko,
  jidori, inspector, About handbook), which were never tagged separately.

## 0.3.34 - 2026-10-29

* **About marinaMoji:** square logo button at the far left of toolbar `.v7`
  opens *The Little Book of Japanese Typography* — an offline eight-page
  handbook (EN/JA/FR) with one specimen per feature page and a link to
  https://marinamoji.crcao.fr. Document is never modified.

## 0.3.33 - 2026-10-29

* **Jidori (字取り):** Apply / Remove approximate fit to N full-width cells via
  `CharKerning` (expand) and `CharScaleWidth` (horizontal shrink only).
  Vertical compress refused (Scale width distorts). Restore prior scale/spacing
  via bookmark + document UserDefinedProperties. Toolbar `.v6`.
* Docs: [`docs/jidori/`](../docs/jidori/).

## 0.3.32 - 2026-10-29

* Typography inspector: list **each** Western / halfwidth-JP punctuation
  occurrence (distinguish `｡` from `.`); clearer inspect toolbar icon; taller report dialog.

## 0.3.31 - 2026-10-29

* **Japanese Typography Inspector (Stage E2):** read-only Inspect command.
  Reports paragraph/document Asian composition settings; conservative diagnostics
  (`PARA_FORBIDDEN_RULES_OFF`, `PUNCTUATION_MIXED_WIDTH`,
  `EXPLICIT_BREAK_BEFORE_NOTSTART`). EN/JA/FR. Toolbar `.v5` (`m18` inspect).
* Docs: [`docs/kinsoku/e2/`](../docs/kinsoku/e2/).

## 0.3.30 - 2026-10-29

* **Tate-chū-yoko (縦中横):** Apply / Remove via native `CharRotation` 90° + fit-to-line.
  Vertical-only apply; selection policy (2-grapheme auto, 3–4 confirm, refuse mixed/CJK /
  warichū overlap); caret detection for exact 2-digit/Latin runs only.
* **Toolbar order fix:** LibreOffice configmgr sorts Addon toolbar item names with
  `LengthContentsCompare` (shorter names first). Unequal-length ids such as
  `i01_render` / `i18_copy_plain` scrambled the button order. Items are now equal-length
  `m01`…`m18`; toolbar id bumped to `.v4`.
* Docs: [`docs/tatechuyoko/`](../docs/tatechuyoko/).

## 0.3.26 - 2026-10-29

* **Emphasis marks (圏点・傍点):** native `CharEmphasis` Apply / menu / Remove.
  Document default preference (`marinaMoji.Typography.EmphasisDefault`); 黒ゴマ default;
  menu offers 黒丸 / 白丸 / 点. Toolbar `.v2`.

## 0.3.22 - 2026-10-29

* Ruby + warichū coexistence: paragraph Text-to-text → Base line on ruby apply.

## 0.3.16 - 2026-10-29

* Warichū Apply / Remove validated (caret-aware remove; span `CharCombine`).

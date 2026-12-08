#!/usr/bin/env node
import assert from "node:assert/strict";
import {
  classifySelection,
  classifyRun,
  selectionCoversWholeParagraphText,
  OK,
  CONFIRM,
  REFUSE,
} from "../src/typography/tatechuyokoPolicy.js";
import {
  applyWarichuInOoxml,
  applyTatechuyokoInOoxml,
  clearEastAsianLayoutInOoxml,
  ooxmlHasWarichu,
  ooxmlHasTatechuyoko,
  ooxmlHasRuby,
} from "../src/typography/eastAsianLayoutOoxml.js";
import {
  buildRubyReplaceOoxml,
  unwrapRubyInOoxml,
  rubyBaseTextFromOoxml,
  baseRunPropsFromOoxml,
  RUBY_ALIGN,
} from "../src/typography/rubyOoxml.js";
import {
  applyFitTextInOoxml,
  clearFitTextInOoxml,
  ooxmlHasFitText,
} from "../src/typography/jidoriOoxml.js";
import {
  countGraphemes,
  fitTextTwipsForCells,
  initialN,
} from "../src/typography/jidoriMath.js";

const bareRun = `<?xml version="1.0"?>
<pkg:package xmlns:pkg="http://schemas.microsoft.com/office/2006/xmlPackage">
  <pkg:part pkg:name="/word/document.xml">
    <pkg:xmlData>
      <w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:body><w:p><w:r><w:t>割り注は良い</w:t></w:r></w:p></w:body>
      </w:document>
    </pkg:xmlData>
  </pkg:part>
</pkg:package>`;

/* --- tate-chū-yoko policy --- */
assert.equal(classifySelection("12").verdict, OK);
assert.equal(classifySelection("AB").verdict, OK);
assert.equal(classifySelection("123").verdict, CONFIRM);
assert.equal(classifySelection("1").verdict, REFUSE);
assert.equal(classifySelection("令和").verdict, REFUSE);
assert.equal(classifySelection("12345").verdict, REFUSE);
assert.equal(classifyRun("12").kind, "digits");
assert.equal(
  selectionCoversWholeParagraphText("全文", "全文"),
  true
);
assert.equal(
  selectionCoversWholeParagraphText("注", "本文注残り"),
  false
);

/* --- warichū / tate OOXML --- */
const warichu = applyWarichuInOoxml(bareRun);
assert.ok(warichu.includes('w:combine="1"'));
assert.equal(ooxmlHasWarichu(warichu), true);
assert.equal(ooxmlHasTatechuyoko(warichu), false);

const tate = applyTatechuyokoInOoxml(bareRun);
assert.ok(tate.includes('w:vert="1"'));
assert.equal(ooxmlHasTatechuyoko(tate), true);

const cleared = clearEastAsianLayoutInOoxml(warichu);
assert.equal(ooxmlHasWarichu(cleared), false);
assert.ok(!cleared.includes("eastAsianLayout"));

/* --- ruby --- */
const rubyPkg = buildRubyReplaceOoxml("漢字", "かんじ", { basePt: 12 });
assert.ok(rubyPkg.includes("<w:ruby>"));
assert.ok(rubyPkg.includes(">かんじ</w:t>"));
assert.ok(rubyPkg.includes(">漢字</w:t>"));
assert.equal(ooxmlHasRuby(rubyPkg), true);
const flat = unwrapRubyInOoxml(rubyPkg);
assert.ok(flat.includes(">漢字</w:t>"));
assert.ok(!flat.includes("<w:ruby>"));
assert.ok(!flat.includes("かんじ"));
// Reading centred / spread 1:2:1, not top-aligned ("left") in vertical text.
assert.equal(RUBY_ALIGN, "distributeSpace");
assert.ok(rubyPkg.includes('<w:rubyAlign w:val="distributeSpace"/>'));
// Modify on Windows: the base comes from the OOXML (selection text is empty).
const winRuby =
  '<pkg:package><pkg:part pkg:name="/word/document.xml"><w:body><w:p><w:r>' +
  '<w:rPr><w:rFonts w:eastAsia="Yu Mincho"/></w:rPr><w:ruby><w:rubyPr><w:rubyAlign w:val="left"/>' +
  '<w:hpsBaseText w:val="24"/></w:rubyPr><w:rt><w:r><w:rPr><w:sz w:val="12"/></w:rPr><w:t>ごつちみかど</w:t></w:r></w:rt>' +
  '<w:rubyBase><w:r><w:rPr><w:rFonts w:eastAsia="Yu Mincho"/><w:sz w:val="24"/></w:rPr><w:t>後土御門</w:t></w:r></w:rubyBase>' +
  '</w:ruby></w:r><w:r><w:t>天皇&amp;</w:t></w:r></w:p></w:body></pkg:part>' +
  '<pkg:part pkg:name="/word/styles.xml"><w:t>style</w:t></pkg:part></pkg:package>';
assert.equal(rubyBaseTextFromOoxml(winRuby), "後土御門天皇&");
assert.equal(baseRunPropsFromOoxml(winRuby), '<w:rFonts w:eastAsia="Yu Mincho"/>');
const kept = buildRubyReplaceOoxml("後土御門", "たなか", {
  basePt: 12,
  runProps: baseRunPropsFromOoxml(winRuby),
});
assert.ok(kept.includes('<w:rPr><w:rFonts w:eastAsia="Yu Mincho"/><w:sz w:val="24"/>'));
assert.equal(
  baseRunPropsFromOoxml('<w:r><w:rPr><w:b/><w:rPrChange w:id="1"><w:rPr><w:i/></w:rPr></w:rPrChange></w:rPr><w:t>x</w:t></w:r>'),
  "<w:b/>"
);

/* --- jidori / fitText --- */
assert.equal(countGraphemes("あい"), 2);
assert.equal(fitTextTwipsForCells(5, 10.5), Math.round(5 * 10.5 * 20));
assert.equal(initialN(3), 3);
const fit = applyFitTextInOoxml(bareRun, 1050, 1);
assert.ok(fit.includes('<w:fitText w:val="1050" w:id="1"/>'));
assert.equal(ooxmlHasFitText(fit), true);
const noFit = clearFitTextInOoxml(fit);
assert.equal(ooxmlHasFitText(noFit), false);

// Only the selected text runs change: not styles, not the paragraph mark.
const styles =
  '<pkg:part pkg:name="/word/styles.xml"><w:rPr><w:sz w:val="21"/></w:rPr></pkg:part>';
const pkgXml =
  '<pkg:part pkg:name="/word/document.xml"><w:p><w:pPr><w:rPr><w:b/></w:rPr></w:pPr>' +
  '<w:r><w:rPr/><w:t>甲</w:t></w:r><w:r><w:t>乙</w:t></w:r>' +
  '<w:r><w:rPr><w:i/><w:rPrChange><w:rPr><w:u/></w:rPr></w:rPrChange></w:rPr><w:t>丙</w:t></w:r>' +
  "</w:p></pkg:part>" +
  styles;
const scoped = applyWarichuInOoxml(pkgXml);
assert.equal(scoped.match(/eastAsianLayout/g).length, 3);
assert.ok(scoped.includes(styles));
assert.ok(scoped.includes("<w:pPr><w:rPr><w:b/></w:rPr></w:pPr>"));
assert.ok(scoped.includes("<w:rPrChange><w:rPr><w:u/></w:rPr></w:rPrChange>"));
assert.equal(ooxmlHasWarichu(scoped), true);
assert.equal(ooxmlHasWarichu(styles.replace("<w:sz", '<w:eastAsianLayout w:combine="1"/><w:sz')), false);
console.log("test_typography: ok");

#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every dialog, report and toolbar string has French and Japanese (no LibreOffice)."""

import ast
import os
import re
import sys
import xml.etree.ElementTree as ET

SRC = os.path.join(os.path.dirname(__file__), "..", "marinamoji_kaeriten")
sys.path.insert(0, SRC)

import jidori  # noqa: E402
import jidori_math  # noqa: E402
import tatechuyoko  # noqa: E402
import typography_analysis  # noqa: E402
import typography_inspector  # noqa: E402
from marinamoji_l10n import STRINGS, tr  # noqa: E402

DIALOG_MODULES = ("warichu", "ruby", "emphasis", "tatechuyoko", "jidori")


def _literal(node):
    if isinstance(node, ast.Constant) and isinstance(node.value, str):
        return node.value
    return None


def _dialog_literals(module):
    with open(os.path.join(SRC, module + ".py"), encoding="utf-8") as handle:
        tree = ast.parse(handle.read())
    for node in ast.walk(tree):
        if not isinstance(node, ast.Call):
            continue
        name = getattr(node.func, "id", None)
        if name in ("_message", "_confirm"):
            values = node.args[1:3]
        elif name == "tr":
            values = node.args[:1]
        else:
            values = []
        values = list(values) + [k.value for k in node.keywords if k.arg == "Label"]
        for value in values:
            text = _literal(value)
            if text:
                yield text


def _missing(texts):
    return sorted(
        {t for t in texts if not (STRINGS.get(t, {}).get("fr") and STRINGS[t].get("ja"))}
    )


def test_dialog_literals_translated():
    for module in DIALOG_MODULES:
        assert _missing(_dialog_literals(module)) == [], module


def test_policy_messages_translated():
    samples = ["", "a\nb", "令和", "!!", "1", "123", "12345", "1.."]
    messages = [tatechuyoko.classify_selection(s)["message_en"] for s in samples]
    assert _missing(m for m in messages if m) == []


def test_jidori_notes_translated():
    plans = [
        jidori_math.plan_jidori("漢", 0),
        jidori_math.plan_jidori("", 3),
        jidori_math.plan_jidori("漢", 3),
        jidori_math.plan_jidori("漢字漢字", 2, vertical=True),
    ]
    assert all(p.mode == "invalid" for p in plans[:1] + plans[2:])
    assert _missing(p.note for p in plans) == []


def test_placeholders_match():
    for msgid, row in STRINGS.items():
        for text in row.values():
            assert re.findall(r"%[sd]", text) == re.findall(r"%[sd]", msgid), msgid


def test_tr_falls_back_to_english():
    assert tr("Apply", "fr") == "Appliquer"
    assert tr("Apply", "en") == "Apply"
    assert tr("not a string we know", "ja") == "not a string we know"
    assert jidori.classify_jidori_length(1)[0] == "ok"


def test_inspector_tables_complete():
    tables = typography_inspector._STRINGS
    for lang in ("fr", "ja"):
        assert sorted(set(tables["en"]) - set(tables[lang])) == [], lang
    for _role, _full, forms in typography_analysis._PAIR_FORMS:
        for _char, _variant, label in forms:
            assert "punct." + label in tables["en"], label


def test_toolbar_titles_translated():
    tree = ET.parse(os.path.join(SRC, "Addons.xcu"))
    oor = "{http://openoffice.org/2001/registry}"
    lang_attr = "{http://www.w3.org/XML/1998/namespace}lang"
    for prop in tree.iter("prop"):
        if prop.get(oor + "name") != "Title":
            continue
        values = {v.get(lang_attr): v.text for v in prop.findall("value")}
        if values.get("en-US") == "marinaMoji":
            continue
        assert values.get("fr") and values.get("ja"), values.get("en-US")


def test_undo_titles_translated():
    with open(os.path.join(SRC, "marinamoji_kaeriten.py"), encoding="utf-8") as handle:
        titles = re.findall(r'_single_undo\(doc, "([^"]+)"\)', handle.read())
    assert len(titles) == 3
    assert _missing(titles) == []


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("ok", name)

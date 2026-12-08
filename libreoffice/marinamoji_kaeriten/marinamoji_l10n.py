# -*- coding: utf-8 -*-
"""Dialog strings in French and Japanese, keyed by the English text.

The typography inspector, the About guide and the emphasis menu keep their own
tables. tests/test_l10n.py fails when a dialog string is missing here.
"""

LANGS = ("en", "fr", "ja")


def ui_lang():
    """LibreOffice UI language: ja / fr / en."""
    try:
        import uno

        ctx = uno.getComponentContext()
        cfg = ctx.ServiceManager.createInstanceWithContext(
            "com.sun.star.configuration.ConfigurationProvider", ctx
        )
        from com.sun.star.beans import PropertyValue

        arg = PropertyValue()
        arg.Name = "nodepath"
        arg.Value = "/org.openoffice.Setup/L10N"
        access = cfg.createInstanceWithArguments(
            "com.sun.star.configuration.ConfigurationAccess", (arg,)
        )
        short = str(access.getByName("ooLocale") or "")[:2].lower()
        if short in LANGS:
            return short
    except Exception:
        pass
    return "en"


def tr(msgid, lang=None):
    """Translation of msgid, or msgid itself. Format with % after calling."""
    row = STRINGS.get(msgid)
    if not row:
        return msgid
    return row.get(lang or ui_lang()) or msgid


# msgid: (fr, ja)
_ROWS = {
    # Edit → Undo titles; the same words as the toolbar (Addons.xcu).
    "Render kaeriten": (
        "Afficher les kaeriten",
        "返り点を表示",
    ),
    "Unrender kaeriten": (
        "Revenir aux caractères kaeriten",
        "返り点を文字に戻す",
    ),
    "Toggle vertical page": (
        "Basculer la page en écriture verticale",
        "ページの縦書きを切り替え",
    ),
    "marinaMoji ruby": (
        "marinaMoji — ruby",
        "marinaMoji ルビ",
    ),
    "marinaMoji emphasis": (
        "marinaMoji — points d’emphase",
        "marinaMoji 圏点",
    ),
    "marinaMoji warichū": (
        "marinaMoji — warichū",
        "marinaMoji 割注",
    ),
    "marinaMoji tate-chū-yoko": (
        "marinaMoji — tate-chū-yoko",
        "marinaMoji 縦中横",
    ),
    "marinaMoji jidori": (
        "marinaMoji — jidori",
        "marinaMoji 字取り",
    ),
    "字取り · Jidori": (
        "字取り · Jidori",
        "字取り",
    ),
    "OK": (
        "OK",
        "OK",
    ),
    "Cancel": (
        "Annuler",
        "キャンセル",
    ),
    "Apply": (
        "Appliquer",
        "適用",
    ),
    "The selection is empty.": (
        "La sélection est vide.",
        "選択範囲が空です。",
    ),
    "Apply changed the underlying text unexpectedly. Please undo and report this.": (
        "L’application a modifié le texte lui-même de façon inattendue. Annulez et signalez ce problème.",
        "適用で本文が意図せず変わりました。元に戻して、この問題をご報告ください。",
    ),
    "Remove changed the underlying text unexpectedly. Please undo and report this.": (
        "Le retrait a modifié le texte lui-même de façon inattendue. Annulez et signalez ce problème.",
        "解除で本文が意図せず変わりました。元に戻して、この問題をご報告ください。",
    ),
    "Apply changed the underlying base text unexpectedly. Please undo and report this.": (
        "L’application a modifié le texte de base de façon inattendue. Annulez et signalez ce problème.",
        "適用で親文字が意図せず変わりました。元に戻して、この問題をご報告ください。",
    ),
    "Remove changed the underlying base text unexpectedly. Please undo and report this.": (
        "Le retrait a modifié le texte de base de façon inattendue. Annulez et signalez ce problème.",
        "解除で親文字が意図せず変わりました。元に戻して、この問題をご報告ください。",
    ),
    "Ruby reading (振り仮名) for the selection:": (
        "Lecture ruby (振り仮名) de la sélection :",
        "選択範囲のルビ（振り仮名）:",
    ),
    "Could not open the ruby dialog (%s).\nSelect the base text and try again.": (
        "Impossible d’ouvrir la boîte de dialogue du ruby (%s).\nSélectionnez le texte de base et réessayez.",
        "ルビのダイアログを開けませんでした（%s）。\n親文字を選択して、もう一度お試しください。",
    ),
    "Select the base text that should receive a ruby reading.": (
        "Sélectionnez le texte de base qui doit recevoir une lecture ruby.",
        "ルビを振る親文字を選択してください。",
    ),
    "This selection is warichū (combined). Remove warichū first, or apply ruby to a separate base span.\n\nNesting ruby inside warichū is unreliable in Writer.": (
        "Cette sélection est en warichū (caractères combinés). Retirez d’abord le warichū, ou appliquez le ruby à un autre passage.\n\nL’imbrication d’un ruby dans un warichū n’est pas fiable dans Writer.",
        "この選択範囲は割注（組み文字）です。先に割注を解除するか、別の親文字にルビを振ってください。\n\nWriter では割注の中のルビは安定しません。",
    ),
    "This selection is tate-chū-yoko. Remove it first, or apply ruby to a separate base span.": (
        "Cette sélection est en tate-chū-yoko. Retirez-le d’abord, ou appliquez le ruby à un autre passage.",
        "この選択範囲は縦中横です。先に解除するか、別の親文字にルビを振ってください。",
    ),
    "A ruby reading belongs to one base run. Select text within a single paragraph.": (
        "Une lecture ruby porte sur un seul passage. Sélectionnez du texte dans un seul paragraphe.",
        "ルビはひと続きの親文字に振ります。一つの段落内で選択してください。",
    ),
    "Could not set RubyText on this selection.\nEnable Asian language support if it is off.": (
        "Impossible de définir le ruby sur cette sélection.\nActivez la prise en charge des langues asiatiques si elle est désactivée.",
        "この選択範囲にルビを設定できませんでした。\nアジア言語サポートが無効の場合は有効にしてください。",
    ),
    "Place the cursor inside ruby text, or select it, then remove.": (
        "Placez le curseur dans un texte avec ruby, ou sélectionnez-le, puis retirez.",
        "ルビの付いたテキスト内にカーソルを置くか選択してから、解除してください。",
    ),
    "No ruby found at the cursor.": (
        "Aucun ruby à l’emplacement du curseur.",
        "カーソル位置にルビはありません。",
    ),
    "Unsupported emphasis style.": (
        "Style de point d’emphase non pris en charge.",
        "対応していない圏点の種類です。",
    ),
    "Select the text that should receive emphasis marks (圏点).": (
        "Sélectionnez le texte qui doit recevoir des points d’emphase (圏点).",
        "圏点を付けるテキストを選択してください。",
    ),
    "Could not set CharEmphasis on this selection.\nEnable Asian language support if it is off.": (
        "Impossible de placer des points d’emphase sur cette sélection.\nActivez la prise en charge des langues asiatiques si elle est désactivée.",
        "この選択範囲に圏点を設定できませんでした。\nアジア言語サポートが無効の場合は有効にしてください。",
    ),
    "Place the cursor inside emphasised text, or select it, then remove.": (
        "Placez le curseur dans un texte portant des points d’emphase, ou sélectionnez-le, puis retirez.",
        "圏点の付いたテキスト内にカーソルを置くか選択してから、解除してください。",
    ),
    "No emphasis marks found at the cursor.": (
        "Aucun point d’emphase à l’emplacement du curseur.",
        "カーソル位置に圏点はありません。",
    ),
    "Could not open the default dialog (%s).": (
        "Impossible d’ouvrir la boîte de dialogue du réglage par défaut (%s).",
        "既定値のダイアログを開けませんでした（%s）。",
    ),
    "Preference module unavailable.": (
        "Module des préférences indisponible.",
        "設定モジュールを利用できません。",
    ),
    "Could not save the document default (%s).": (
        "Impossible d’enregistrer la valeur par défaut du document (%s).",
        "文書の既定値を保存できませんでした（%s）。",
    ),
    "Could not access document properties.": (
        "Impossible d’accéder aux propriétés du document.",
        "文書のプロパティにアクセスできません。",
    ),
    "Document default is now %s.\nExisting emphasis marks were not changed.": (
        "Valeur par défaut du document : %s.\nLes points d’emphase existants n’ont pas été modifiés.",
        "文書の既定を「%s」にしました。\n既存の圏点は変更していません。",
    ),
    "Could not open the emphasis menu.": (
        "Impossible d’ouvrir le menu des points d’emphase.",
        "圏点メニューを開けませんでした。",
    ),
    "Apply emphasis marks — %s": (
        "Appliquer des points d’emphase — %s",
        "圏点を付ける — %s",
    ),
    "Select the annotation text to format as warichū (leave some body text outside the selection).": (
        "Sélectionnez le texte de l’annotation à mettre en warichū (laissez du texte courant hors de la sélection).",
        "割注にする注の部分を選択してください（本文を少し選択範囲の外に残してください）。",
    ),
    "The whole paragraph is selected. Warichū must be a character span inside the paragraph (for example: 本文 + selected note).\n\nSelect only the note text, then try again.": (
        "Tout le paragraphe est sélectionné. Le warichū doit être un passage à l’intérieur du paragraphe (par exemple : 本文 + la note sélectionnée).\n\nSélectionnez seulement le texte de la note, puis réessayez.",
        "段落全体が選択されています。割注は段落内の一部にする必要があります（例：本文＋選択した注）。\n\n注の部分だけを選択して、もう一度お試しください。",
    ),
    "This selection already has ruby. Remove ruby first, or apply warichū to a separate note span.\n\nNesting warichū on ruby base characters is unreliable in Writer.": (
        "Cette sélection porte déjà un ruby. Retirez-le d’abord, ou appliquez le warichū à une autre note.\n\nDans Writer, un warichū sur des caractères annotés d’un ruby n’est pas fiable.",
        "この選択範囲にはすでにルビがあります。先にルビを解除するか、別の注に割注を適用してください。\n\nWriter ではルビの親文字への割注は安定しません。",
    ),
    "This selection is tate-chū-yoko. Remove it first, or apply warichū to a separate note span.": (
        "Cette sélection est en tate-chū-yoko. Retirez-le d’abord, ou appliquez le warichū à une autre note.",
        "この選択範囲は縦中横です。先に解除するか、別の注に割注を適用してください。",
    ),
    "Warichū is one note inside a paragraph. Select text within a single paragraph.": (
        "Un warichū est une note à l’intérieur d’un paragraphe. Sélectionnez du texte dans un seul paragraphe.",
        "割注は段落内の一つの注です。一つの段落内で選択してください。",
    ),
    "Could not set CharCombineIsOn on this selection.": (
        "Impossible d’appliquer le warichū à cette sélection.",
        "この選択範囲に割注を設定できませんでした。",
    ),
    "Place the cursor inside a warichū annotation, or select it, then remove.": (
        "Placez le curseur dans une annotation en warichū, ou sélectionnez-la, puis retirez.",
        "割注の中にカーソルを置くか選択してから、解除してください。",
    ),
    "No warichū formatting found at the cursor. Click inside a two-line annotation, or select it.": (
        "Aucun warichū à l’emplacement du curseur. Cliquez dans une annotation sur deux lignes, ou sélectionnez-la.",
        "カーソル位置に割注はありません。2 行組の注の中をクリックするか、選択してください。",
    ),
    "Select a short number or letter sequence, or place the cursor inside one.": (
        "Sélectionnez une courte suite de chiffres ou de lettres, ou placez le curseur dedans.",
        "短い数字や英字を選択するか、その中にカーソルを置いてください。",
    ),
    "This selection crosses a line or paragraph break.": (
        "Cette sélection franchit un saut de ligne ou de paragraphe.",
        "選択範囲が改行や段落をまたいでいます。",
    ),
    "Tate-chū-yoko is intended for short horizontal sequences in vertical text. Select only the digits or letters to combine (for example `12` in `令和12年`), not the surrounding Japanese.": (
        "Le tate-chū-yoko est destiné aux courtes suites horizontales dans un texte vertical. Sélectionnez seulement les chiffres ou les lettres à réunir (par exemple `12` dans `令和12年`), pas le japonais qui les entoure.",
        "縦中横は縦書き中の短い横並びに使います。まとめる数字や英字だけを選択し（例：`令和12年` の `12`）、前後の日本語は含めないでください。",
    ),
    "Tate-chū-yoko is intended for short horizontal sequences in vertical text. Select only the digits or letters to combine.": (
        "Le tate-chū-yoko est destiné aux courtes suites horizontales dans un texte vertical. Sélectionnez seulement les chiffres ou les lettres à réunir.",
        "縦中横は縦書き中の短い横並びに使います。まとめる数字や英字だけを選択してください。",
    ),
    "A single character is not conventional tate-chū-yoko. Select a short sequence such as two digits.": (
        "Un caractère isolé ne se met pas en tate-chū-yoko. Sélectionnez une courte suite, par exemple deux chiffres.",
        "1 文字だけの縦中横は一般的ではありません。数字 2 文字などの短い並びを選択してください。",
    ),
    "This selection is longer than a conventional two-character tate-chū-yoko. Characters may look compressed. Apply anyway?": (
        "Cette sélection dépasse les deux caractères habituels du tate-chū-yoko. Les caractères risquent de paraître comprimés. Appliquer quand même ?",
        "縦中横は通常 2 文字ですが、この選択範囲はそれより長いため、文字がつぶれて見えることがあります。適用しますか？",
    ),
    "This selection is too long for conventional tate-chū-yoko. Try selecting a shorter sequence.": (
        "Cette sélection est trop longue pour un tate-chū-yoko. Essayez une suite plus courte.",
        "縦中横にするには選択範囲が長すぎます。もっと短い並びを選択してください。",
    ),
    "Tate-chū-yoko is intended for vertical writing.": (
        "Le tate-chū-yoko est destiné à l’écriture verticale.",
        "縦中横は縦書きで使います。",
    ),
    "This selection overlaps an existing annotation. Adjust the selection before applying tate-chū-yoko.": (
        "Cette sélection chevauche une annotation existante. Ajustez-la avant d’appliquer le tate-chū-yoko.",
        "選択範囲が既存の注記と重なっています。範囲を調整してから縦中横を適用してください。",
    ),
    "Could not apply tate-chū-yoko on this selection.\nEnable Asian language support if it is off.": (
        "Impossible d’appliquer le tate-chū-yoko à cette sélection.\nActivez la prise en charge des langues asiatiques si elle est désactivée.",
        "この選択範囲に縦中横を適用できませんでした。\nアジア言語サポートが無効の場合は有効にしてください。",
    ),
    "Place the cursor inside 縦中横 text, or select it, then remove.": (
        "Placez le curseur dans un texte en 縦中横 (tate-chū-yoko), ou sélectionnez-le, puis retirez.",
        "縦中横のテキスト内にカーソルを置くか選択してから、解除してください。",
    ),
    "No tate-chū-yoko found at the cursor.": (
        "Aucun tate-chū-yoko à l’emplacement du curseur.",
        "カーソル位置に縦中横はありません。",
    ),
    "Selection is too long for jidori (maximum %d characters).": (
        "La sélection est trop longue pour le jidori (%d caractères au maximum).",
        "字取りには選択範囲が長すぎます（最大 %d 文字）。",
    ),
    "Fit %d characters into a fixed cell count?\nLong selections can look uneven.": (
        "Répartir %d caractères sur un nombre fixe de cases ?\nLes longues sélections peuvent paraître irrégulières.",
        "%d 文字を指定の字数に収めますか？\n長い範囲は不揃いに見えることがあります。",
    ),
    "Fit the selected text into:": (
        "Répartir le texte sélectionné sur :",
        "選択したテキストを次の字数に収める:",
    ),
    "character cells": (
        "cases",
        "字分",
    ),
    "Approximate fit to N full-width character positions.": (
        "Ajustement approximatif sur N positions pleine chasse.",
        "全角 N 字分の幅におおよそ合わせます。",
    ),
    "Vertical: expansion only (compression not supported).": (
        "Vertical : expansion seulement (compression non prise en charge).",
        "縦書き: 拡張のみ（圧縮は未対応）。",
    ),
    "Enter a whole number from %d to %d.": (
        "Saisissez un nombre entier de %d à %d.",
        "%d から %d までの整数を入力してください。",
    ),
    "Could not open the jidori dialog (%s).": (
        "Impossible d’ouvrir la boîte de dialogue du jidori (%s).",
        "字取りのダイアログを開けませんでした（%s）。",
    ),
    "Select the text to fit into a specified number of character cells.": (
        "Sélectionnez le texte à répartir sur un nombre de cases donné.",
        "指定の字数に収めるテキストを選択してください。",
    ),
    "Jidori applies to a single inline run.\nSelect text within one paragraph only.": (
        "Le jidori s’applique à un seul passage.\nSélectionnez du texte dans un seul paragraphe.",
        "字取りはひと続きの文字列に適用します。\n一つの段落内で選択してください。",
    ),
    "Jidori currently supports Japanese (CJK) text only.\nLatin letters and Western digits are not fitted as full-width cells.": (
        "Le jidori ne prend en charge pour l’instant que le texte japonais (CJC).\nLes lettres latines et les chiffres occidentaux ne sont pas répartis en cases pleine chasse.",
        "字取りは現在、日本語（CJK）の文字だけに対応しています。\n欧文字と算用数字は全角の字数に合わせられません。",
    ),
    "Cannot apply jidori on warichū. Remove warichū first, or select other text.": (
        "Impossible d’appliquer le jidori à un warichū. Retirez-le d’abord, ou sélectionnez un autre texte.",
        "割注には字取りを適用できません。先に割注を解除するか、別のテキストを選択してください。",
    ),
    "Cannot apply jidori on ruby. Remove ruby first, or select other text.": (
        "Impossible d’appliquer le jidori à un ruby. Retirez-le d’abord, ou sélectionnez un autre texte.",
        "ルビの付いた文字には字取りを適用できません。先にルビを解除するか、別のテキストを選択してください。",
    ),
    "Cannot apply jidori on tate-chū-yoko. Remove it first, or select other text.": (
        "Impossible d’appliquer le jidori à un tate-chū-yoko. Retirez-le d’abord, ou sélectionnez un autre texte.",
        "縦中横には字取りを適用できません。先に解除するか、別のテキストを選択してください。",
    ),
    "Selection refused.": (
        "Sélection refusée.",
        "この選択範囲は使えません。",
    ),
    "Select the entire existing jidori span to change N.": (
        "Sélectionnez tout le passage en jidori existant pour changer N.",
        "字数を変えるには、字取りされた範囲全体を選択してください。",
    ),
    "Selection has mixed character scaling or spacing.\nSelect a uniformly formatted run.": (
        "La sélection mélange plusieurs échelles ou espacements de caractères.\nSélectionnez un passage formaté uniformément.",
        "選択範囲に異なる文字幅や字間が混在しています。\n書式がそろった範囲を選択してください。",
    ),
    "Compression into fewer cells is not supported in vertical writing yet.\nExpanding into more cells works. For fewer cells, use horizontal writing\nor set Scale width manually (glyphs may distort).": (
        "La compression sur moins de cases n’est pas encore prise en charge en écriture verticale.\nL’expansion sur davantage de cases fonctionne. Pour moins de cases, écrivez à l’horizontale\nou réglez l’échelle de largeur à la main (les glyphes risquent d’être déformés).",
        "縦書きで字数を減らす圧縮にはまだ対応していません。\n字数を増やす拡張は使えます。字数を減らすには、横書きにするか\n文字幅の倍率を手動で設定してください（字形がゆがむことがあります）。",
    ),
    "Cannot apply jidori for this selection and N.\n(%s)": (
        "Impossible d’appliquer le jidori à cette sélection avec ce N.\n(%s)",
        "この選択範囲と字数では字取りを適用できません。\n（%s）",
    ),
    "target_cells < 1": (
        "nombre de cases inférieur à 1",
        "字数が 1 未満です",
    ),
    "empty text": (
        "texte vide",
        "テキストが空です",
    ),
    "single grapheme expand unsupported (no inter-character gap)": (
        "impossible d’étendre un graphème isolé (aucun intervalle entre caractères)",
        "1 文字だけは拡張できません（字間がありません）",
    ),
    "vertical compress unsupported (CharScaleWidth distorts)": (
        "compression verticale non prise en charge (l’échelle de largeur déforme)",
        "縦書きの圧縮は未対応です（文字幅の倍率で字形がゆがみます）",
    ),
    "Could not set character scaling/spacing.": (
        "Impossible de régler l’échelle ou l’espacement des caractères.",
        "文字幅や字間を設定できませんでした。",
    ),
    "Text changed unexpectedly. Please undo and report this.": (
        "Le texte a changé de façon inattendue. Annulez et signalez ce problème.",
        "本文が意図せず変わりました。元に戻して、この問題をご報告ください。",
    ),
    "Jidori formatting was applied, but a bookmark could not be created.\nRemove jidori may not restore prior formatting after save.": (
        "Le jidori a été appliqué, mais le repère de texte n’a pas pu être créé.\nAprès enregistrement, le retrait du jidori pourrait ne pas rétablir le formatage antérieur.",
        "字取りは適用しましたが、ブックマークを作成できませんでした。\n保存後は、字取りを解除しても元の書式に戻らない場合があります。",
    ),
    "Formatting applied, but restore metadata could not be saved.\nRemove after reopen may not restore prior scaling/spacing.": (
        "Formatage appliqué, mais les données de restauration n’ont pas pu être enregistrées.\nAprès réouverture, le retrait pourrait ne pas rétablir l’échelle et l’espacement antérieurs.",
        "書式は適用しましたが、復元用の情報を保存できませんでした。\n開き直した後は、解除しても元の文字幅や字間に戻らない場合があります。",
    ),
    "Select the jidori text (or place the caret inside it).": (
        "Sélectionnez le texte en jidori (ou placez-y le curseur).",
        "字取りされたテキストを選択するか、その中にカーソルを置いてください。",
    ),
    "No marinaMoji jidori formatting was identified in this selection.": (
        "Aucun jidori marinaMoji n’a été reconnu dans cette sélection.",
        "この選択範囲に marinaMoji の字取りは見つかりません。",
    ),
    "A jidori bookmark was found, but restore data is missing.\nRefusing to reset scaling/spacing to defaults.": (
        "Un repère de jidori a été trouvé, mais les données de restauration manquent.\nL’échelle et l’espacement ne seront pas remis aux valeurs par défaut.",
        "字取りのブックマークはありますが、復元用の情報がありません。\n文字幅と字間を既定値に戻す操作は行いません。",
    ),
    "Text changed unexpectedly while removing jidori. Please undo.": (
        "Le texte a changé de façon inattendue pendant le retrait du jidori. Annulez l’opération.",
        "字取りの解除中に本文が意図せず変わりました。元に戻してください。",
    ),
}

STRINGS = {k: {"fr": v[0], "ja": v[1]} for k, v in _ROWS.items()}

/**
 * French and Japanese UI strings, keyed by the English text (see i18n.js).
 */

export const STRINGS = {
  "Word API still loading. Wait a few seconds and try again, or reopen the pane.": {
    fr: "L’API de Word est encore en cours de chargement. Patientez quelques secondes puis réessayez, ou rouvrez le volet.",
    ja: "Word の API を読み込み中です。数秒待ってからやり直すか、パネルを開き直してください。",
  },
  "Nothing to export in this scope.": {
    fr: "Rien à exporter dans cette portée.",
    ja: "この範囲には書き出すものがありません。",
  },
  "Automatic copy failed. The text is in the box below — click it, then press {copy}.": {
    fr: "La copie automatique a échoué. Le texte est dans le cadre ci-dessous : cliquez dedans, puis appuyez sur {copy}.",
    ja: "自動コピーに失敗しました。テキストは下の欄にあります。欄をクリックして {copy} を押してください。",
  },
  "Default emphasis is now {name}.": {
    fr: "Le point d’emphase par défaut est désormais : {name}.",
    ja: "既定の圏点を「{name}」にしました。",
  },
  "Nothing to copy.": {
    fr: "Rien à copier.",
    ja: "コピーするものがありません。",
  },
  "Add-ins shows a preview only — Word is not connected here. Open a document, then Home → Kaeriten → Kaeriten pane.": {
    fr: "« Compléments » n’affiche qu’un aperçu : Word n’est pas connecté ici. Ouvrez un document, puis Accueil → Kaeriten → Volet Kaeriten.",
    ja: "「アドイン」画面はプレビューのみで、Word に接続されていません。文書を開いてから、ホーム → 返り点 → 返り点パネル を選んでください。",
  },
  "Word did not connect. Check your internet connection, {quit}, then reopen the pane from Home → Kaeriten.": {
    fr: "Word ne s’est pas connecté. Vérifiez votre connexion Internet, {quit}, puis rouvrez le volet depuis Accueil → Kaeriten.",
    ja: "Word に接続できませんでした。インターネット接続を確認し、{quit}から、ホーム → 返り点 でパネルを開き直してください。",
  },
  "Office.js did not load. Check your internet connection and restart Word.": {
    fr: "Office.js ne s’est pas chargé. Vérifiez votre connexion Internet et redémarrez Word.",
    ja: "Office.js を読み込めませんでした。インターネット接続を確認して Word を再起動してください。",
  },
  "Open this add-in from Microsoft Word.": {
    fr: "Ouvrez ce complément depuis Microsoft Word.",
    ja: "このアドインは Microsoft Word から開いてください。",
  },
  "quit Word (⌘Q)": {
    fr: "quittez Word (⌘Q)",
    ja: "Word を終了して（⌘Q）",
  },
  "close Word": {
    fr: "fermez Word",
    ja: "Word を閉じて",
  },
  "mapping.json not found": {
    fr: "mapping.json est introuvable",
    ja: "mapping.json が見つかりません",
  },
  "The grey placeholder is selected. Click in the document, type 說㆒㆑者 with marinaMoji, select it, then Render.": {
    fr: "Le texte indicatif grisé est sélectionné. Cliquez dans le document, tapez 說㆒㆑者 avec marinaMoji, sélectionnez-le, puis lancez le rendu.",
    ja: "灰色のプレースホルダーが選択されています。文書内をクリックし、marinaMoji で 說㆒㆑者 と入力して選択してから「整形」を押してください。",
  },
  "Select the formatted kaeriten (e.g. 漢 with a small レ beside it), then Unrender.": {
    fr: "Sélectionnez le kaeriten mis en forme (par ex. 漢 accompagné d’un petit レ), puis annulez le rendu.",
    ja: "整形済みの返り点（例：小さな レ の付いた 漢）を選択してから「整形を解除」を押してください。",
  },
  "The grey placeholder is selected. Select your document text with rendered kaeriten, then Unrender.": {
    fr: "Le texte indicatif grisé est sélectionné. Sélectionnez le texte du document contenant des kaeriten mis en forme, puis annulez le rendu.",
    ja: "灰色のプレースホルダーが選択されています。整形済みの返り点を含む本文を選択してから「整形を解除」を押してください。",
  },
  "The selected text does not contain kaeriten marks (e.g. 漢㆒㆑字). Select text with marks, or clear the selection to render the whole document.": {
    fr: "Le texte sélectionné ne contient pas de kaeriten (par ex. 漢㆒㆑字). Sélectionnez un texte avec des marques, ou annulez la sélection pour traiter tout le document.",
    ja: "選択範囲に返り点がありません（例：漢㆒㆑字）。返り点を含むテキストを選択するか、選択を解除して文書全体を整形してください。",
  },
  "The grey placeholder is selected. Type 說㆒㆑者 with marinaMoji, select it, then Render.": {
    fr: "Le texte indicatif grisé est sélectionné. Tapez 說㆒㆑者 avec marinaMoji, sélectionnez-le, puis lancez le rendu.",
    ja: "灰色のプレースホルダーが選択されています。marinaMoji で 說㆒㆑者 と入力して選択してから「整形」を押してください。",
  },
  "Could not locate base character “{base}” in cluster.": {
    fr: "Caractère de base « {base} » introuvable dans le groupe.",
    ja: "まとまりの中に親文字「{base}」が見つかりません。",
  },
  "Could not remove marks “{marks}” after “{base}”. Select 說㆒㆑者 on one line and Render again.": {
    fr: "Impossible de retirer les marques « {marks} » après « {base} ». Sélectionnez 說㆒㆑者 sur une seule ligne et relancez le rendu.",
    ja: "「{base}」の後の返り点「{marks}」を削除できませんでした。說㆒㆑者 を一行で選択して、もう一度「整形」を押してください。",
  },
  "Marks still present after render for “{cluster}”.": {
    fr: "Les marques de « {cluster} » sont toujours là après le rendu.",
    ja: "整形後も「{cluster}」の返り点が残っています。",
  },
  "OOXML structure: {detail}": {
    fr: "Structure OOXML : {detail}",
    ja: "OOXML の構造: {detail}",
  },
  "Word probe: {detail}": {
    fr: "Essai dans Word : {detail}",
    ja: "Word での試行: {detail}",
  },
  "OOXML failed ({ooxml}); API fallback also failed ({api}).": {
    fr: "Échec de l’OOXML ({ooxml}) ; la solution de repli par l’API a aussi échoué ({api}).",
    ja: "OOXML の処理に失敗しました（{ooxml}）。API による代替処理も失敗しました（{api}）。",
  },
  "Probe: {detail}.": {
    fr: "Essai : {detail}.",
    ja: "試行: {detail}。",
  },
  "Word rejected kaeriten OOXML ({detail}).": {
    fr: "Word a refusé l’OOXML du kaeriten ({detail}).",
    ja: "Word が返り点の OOXML を受け付けませんでした（{detail}）。",
  },
  "API fallback is enabled in mapping.json; if you still see this, re-render or set word_primary: content_control.": {
    fr: "La solution de repli par l’API est activée dans mapping.json ; si ce message persiste, relancez le rendu ou définissez word_primary: content_control.",
    ja: "mapping.json で API による代替処理は有効です。それでも表示される場合は、もう一度整形するか word_primary: content_control を設定してください。",
  },
  "Marks still present after float render for “{cluster}”.": {
    fr: "Les marques de « {cluster} » sont toujours là après le rendu flottant.",
    ja: "フローティング整形の後も「{cluster}」の返り点が残っています。",
  },
  "Could not find marks “{marks}” after “{base}”. Put the whole cluster on one line, select it, then Render again.": {
    fr: "Marques « {marks} » introuvables après « {base} ». Placez tout le groupe sur une seule ligne, sélectionnez-le, puis relancez le rendu.",
    ja: "「{base}」の後に返り点「{marks}」が見つかりません。まとまり全体を一行に置いて選択し、もう一度「整形」を押してください。",
  },
  "Marks still present after rendering “{cluster}”.": {
    fr: "Les marques sont toujours là après le rendu de « {cluster} ».",
    ja: "「{cluster}」を整形しても返り点が残っています。",
  },
  "(compound marks)": {
    fr: "(marques composées)",
    ja: "（複合返り点）",
  },
  "Could not render “{cluster}”{compound}: {detail}": {
    fr: "Impossible de mettre en forme « {cluster} »{compound} : {detail}",
    ja: "「{cluster}」{compound}を整形できませんでした: {detail}",
  },
  "Render could not format any kaeriten marks. Re-type 漢㆒㆑字 on one line, select it, or clear the selection to scan the whole document.": {
    fr: "Le rendu n’a pu mettre en forme aucun kaeriten. Retapez 漢㆒㆑字 sur une seule ligne et sélectionnez-le, ou annulez la sélection pour parcourir tout le document.",
    ja: "返り点を一つも整形できませんでした。漢㆒㆑字 を一行で入力し直して選択するか、選択を解除して文書全体を対象にしてください。",
  },
  "Only {done} of {total} mark group(s) in the render scope were formatted. Put each compound mark group on one line (no line break between ㆒ and ㆑), then Render again.": {
    fr: "Seuls {done} groupe(s) de marques sur {total} ont été mis en forme. Placez chaque groupe composé sur une seule ligne (sans saut entre ㆒ et ㆑), puis relancez le rendu.",
    ja: "対象範囲の返り点 {total} 組のうち {done} 組だけを整形しました。複合返り点はそれぞれ一行に置き（㆒ と ㆑ の間で改行しない）、もう一度「整形」を押してください。",
  },
  "No kaeriten source or views found in scope. Type 說㆒㆑者 with marinaMoji, or select formatted kaeriten.": {
    fr: "Aucun kaeriten, brut ou mis en forme, dans la portée. Tapez 說㆒㆑者 avec marinaMoji, ou sélectionnez un kaeriten mis en forme.",
    ja: "対象範囲に返り点がありません。marinaMoji で 說㆒㆑者 と入力するか、整形済みの返り点を選択してください。",
  },
  "Removed the kaeriten box but could not restore Unicode marks (㆒㆑). Press Undo ({undo}), select the whole word including the kanji, then Unrender again—or type the marks after the kanji manually.": {
    fr: "Le cadre du kaeriten a été retiré, mais les marques Unicode (㆒㆑) n’ont pas pu être rétablies. Annulez ({undo}), sélectionnez le mot entier avec le kanji, puis annulez de nouveau le rendu — ou tapez les marques à la main après le kanji.",
    ja: "返り点の枠は削除しましたが、Unicode の返り点（㆒㆑）を復元できませんでした。{undo} で元に戻し、漢字を含む語全体を選択してもう一度「整形を解除」を押すか、漢字の後に返り点を手入力してください。",
  },
  "No marinaMoji kaeriten found in the selection. Select the whole word (kanji + small mark), e.g. の and tiny レ, or 說㆒㆑, then Unrender. Re-render after updating the add-in if this text was formatted earlier.": {
    fr: "Aucun kaeriten marinaMoji dans la sélection. Sélectionnez le mot entier (kanji + petite marque), par ex. の avec un petit レ, ou 說㆒㆑, puis annulez le rendu. Si ce texte a été mis en forme auparavant, relancez le rendu après la mise à jour du complément.",
    ja: "選択範囲に marinaMoji の返り点が見つかりません。語全体（漢字と小さな返り点。例：の と小さな レ、または 說㆒㆑）を選択して「整形を解除」を押してください。以前に整形した文章の場合は、アドインを更新してから整形し直してください。",
  },
  "Could not find base kanji before kaeriten box.": {
    fr: "Kanji de base introuvable avant le cadre du kaeriten.",
    ja: "返り点の枠の前に親漢字が見つかりません。",
  },
  "Could not locate inline kaeriten for OOXML refresh.": {
    fr: "Kaeriten en ligne introuvable pour l’actualisation OOXML.",
    ja: "OOXML で更新する行内の返り点が見つかりません。",
  },
  "OOXML refresh failed ({detail}).": {
    fr: "Échec de l’actualisation OOXML ({detail}).",
    ja: "OOXML の更新に失敗しました（{detail}）。",
  },
  "A newer Word add-in registration is available. Download the Mac installer or production manifest from the release page, install it, then quit and reopen Word.": {
    fr: "Une nouvelle déclaration du complément Word est disponible. Téléchargez l’installateur Mac ou le manifeste de production depuis la page des versions, installez-le, puis quittez et rouvrez Word.",
    ja: "Word アドインの新しい登録ファイルがあります。リリースページから Mac 用インストーラーか本番用マニフェストをダウンロードしてインストールし、Word を終了して開き直してください。",
  },
  "A newer Word add-in build is available. Quit and reopen Word (online) to load the latest code from GitHub Pages.": {
    fr: "Une version plus récente du complément Word est disponible. Quittez et rouvrez Word (en ligne) pour charger le dernier code depuis GitHub Pages.",
    ja: "Word アドインの新しいビルドがあります。インターネットに接続した状態で Word を終了して開き直すと、GitHub Pages から最新のコードが読み込まれます。",
  },
  "Remote {remote} · local {local}": {
    fr: "En ligne : {remote} · installée : {local}",
    ja: "公開版 {remote} · 使用中 {local}",
  },
  "Release notes": {
    fr: "Notes de version",
    ja: "リリースノート",
  },
  "Dismiss": {
    fr: "Ignorer",
    ja: "閉じる",
  },
  "Inserted {text} as text (an encoded character needs no drawing).": {
    fr: "{text} inséré comme texte (un caractère encodé n’a pas besoin de dessin).",
    ja: "{text} をテキストとして挿入しました（符号化されている文字は図形が不要です）。",
  },
  "XmlSvg insert failed ({code})": {
    fr: "Échec de l’insertion XmlSvg ({code})",
    ja: "XmlSvg の挿入に失敗しました（{code}）",
  },
  "Composed SVG needs Word desktop (ImageCoercion 1.2). Word on the web cannot insert SVG this way.": {
    fr: "L’insertion d’un caractère composé (SVG) exige Word pour ordinateur (ImageCoercion 1.2). Word pour le web ne peut pas insérer de SVG ainsi.",
    ja: "組み立てた文字（SVG）の挿入にはデスクトップ版 Word（ImageCoercion 1.2）が必要です。Word on the web ではこの方法で SVG を挿入できません。",
  },
  "The clipboard has no composed drawing. Click Insert in the character composer first. (An encoded character can simply be pasted into the document with {paste}.)": {
    fr: "Le presse-papiers ne contient pas de caractère composé. Cliquez d’abord sur « Insérer » dans le compositeur de caractères. (Un caractère encodé se colle directement dans le document avec {paste}.)",
    ja: "クリップボードに組み立てた文字がありません。先に文字組み立てツールで「挿入」を押してください。（符号化されている文字は {paste} で文書にそのまま貼り付けられます。）",
  },
  "Word did not let the pane read the clipboard. Click Insert in the composer, then press {paste} in the paste box below. An encoded character can also be pasted straight into the document with {paste}.": {
    fr: "Word n’a pas autorisé le volet à lire le presse-papiers. Cliquez sur « Insérer » dans le compositeur, puis appuyez sur {paste} dans la zone de collage ci-dessous. Un caractère encodé peut aussi être collé directement dans le document avec {paste}.",
    ja: "Word がパネルからのクリップボード読み取りを許可しませんでした。組み立てツールで「挿入」を押し、下の貼り付け欄で {paste} を押してください。符号化されている文字は {paste} で文書に直接貼り付けることもできます。",
  },
  "That is not a composed drawing. Click Insert in the character composer, then paste.": {
    fr: "Ce n’est pas un caractère composé. Cliquez sur « Insérer » dans le compositeur de caractères, puis collez.",
    ja: "これは組み立てた文字ではありません。文字組み立てツールで「挿入」を押してから貼り付けてください。",
  },
  "Inserted composed character ({ids}) at ~{size} pt.": {
    fr: "Caractère composé ({ids}) inséré à environ {size} pt.",
    ja: "組み立てた文字（{ids}）を約 {size} pt で挿入しました。",
  },
  "Canvas is unavailable; inline-picture rendering needs the task pane.": {
    fr: "Canvas n’est pas disponible ; le rendu en image dans le texte nécessite le volet.",
    ja: "Canvas が使えません。行内画像での整形にはパネルが必要です。",
  },
  "Missing kaeriten view (wp:inline or w:sdt)": {
    fr: "Affichage du kaeriten absent (wp:inline ou w:sdt)",
    ja: "返り点の表示要素がありません（wp:inline または w:sdt）",
  },
  "Missing marinaMoji source tag in descr/tag": {
    fr: "Balise source marinaMoji absente de descr/tag",
    ja: "descr/tag に marinaMoji の原文タグがありません",
  },
  "Word removed the inline kaeriten box (shape flattened). Try re-render or use LibreOffice for editing.": {
    fr: "Word a supprimé le cadre du kaeriten (forme aplatie). Relancez le rendu ou modifiez le document avec LibreOffice.",
    ja: "Word が行内の返り点の枠を削除しました（図形が平坦化されました）。整形し直すか、LibreOffice で編集してください。",
  },
  "Ready": {
    fr: "Prêt",
    ja: "準備完了",
  },
  "Working…": {
    fr: "En cours…",
    ja: "処理中…",
  },
  "Done.": {
    fr: "Terminé.",
    ja: "完了しました。",
  },
  "Cancelled.": {
    fr: "Annulé.",
    ja: "キャンセルしました。",
  },
  "Waiting for your answer…": {
    fr: "En attente de votre réponse…",
    ja: "回答を待っています…",
  },
  "Open {url} in a browser.": {
    fr: "Ouvrez {url} dans un navigateur.",
    ja: "ブラウザーで {url} を開いてください。",
  },
  "Scope: —": {
    fr: "Portée : —",
    ja: "対象: —",
  },
  "Scope: entire document": {
    fr: "Portée : tout le document",
    ja: "対象: 文書全体",
  },
  "Scope: selection ({preview})": {
    fr: "Portée : sélection ({preview})",
    ja: "対象: 選択範囲（{preview}）",
  },
  "Scope: selection or entire document": {
    fr: "Portée : sélection ou tout le document",
    ja: "対象: 選択範囲または文書全体",
  },
  "Compound marks will touch on next Render.": {
    fr: "Au prochain rendu, les marques composées se toucheront.",
    ja: "次の整形から複合返り点を密着させます。",
  },
  "Normal compound spacing on next Render.": {
    fr: "Au prochain rendu, les marques composées auront l’espacement normal.",
    ja: "次の整形から複合返り点を通常の間隔にします。",
  },
  "Resized 1 composed character.": {
    fr: "1 caractère composé redimensionné.",
    ja: "組み立てた文字 1 字のサイズを調整しました。",
  },
  "Resized {n} composed characters.": {
    fr: "{n} caractères composés redimensionnés.",
    ja: "組み立てた文字 {n} 字のサイズを調整しました。",
  },
  "Formatted 1 kaeriten group.": {
    fr: "1 groupe de kaeriten mis en forme.",
    ja: "返り点 1 組を整形しました。",
  },
  "Formatted {n} kaeriten groups.": {
    fr: "{n} groupes de kaeriten mis en forme.",
    ja: "返り点 {n} 組を整形しました。",
  },
  "Updated kaeriten views in scope.": {
    fr: "Kaeriten de la portée actualisés.",
    ja: "対象範囲の返り点の表示を更新しました。",
  },
  "Restored 1 kaeriten view.": {
    fr: "1 kaeriten revenu au texte brut.",
    ja: "返り点の表示を 1 件元に戻しました。",
  },
  "Restored {n} kaeriten views.": {
    fr: "{n} kaeriten revenus au texte brut.",
    ja: "返り点の表示を {n} 件元に戻しました。",
  },
  "Copied plain text.": {
    fr: "Texte brut copié.",
    ja: "プレーンテキストをコピーしました。",
  },
  "Connecting to Word…": {
    fr: "Connexion à Word…",
    ja: "Word に接続中…",
  },
  "Select the characters to emphasise first.": {
    fr: "Sélectionnez d’abord les caractères à mettre en emphase.",
    ja: "先に圏点を付ける文字を選択してください。",
  },
  "Could not read the selection as OOXML.": {
    fr: "Impossible de lire la sélection en OOXML.",
    ja: "選択範囲を OOXML として読み取れませんでした。",
  },
  "Applied {name} to 1 character.": {
    fr: "{name} appliqué à 1 caractère.",
    ja: "1 文字に「{name}」を付けました。",
  },
  "Applied {name} to the selection.": {
    fr: "{name} appliqué à la sélection.",
    ja: "選択範囲に「{name}」を付けました。",
  },
  "Select the emphasised text first (or place a range).": {
    fr: "Sélectionnez d’abord le texte portant des points d’emphase.",
    ja: "先に圏点の付いたテキストを選択してください。",
  },
  "Removed emphasis marks.": {
    fr: "Points d’emphase retirés.",
    ja: "圏点を外しました。",
  },
  "OOXML package is empty.": {
    fr: "Le paquet OOXML est vide.",
    ja: "OOXML パッケージが空です。",
  },
  "Missing emphasis value.": {
    fr: "Valeur d’emphase manquante.",
    ja: "圏点の値がありません。",
  },
  "Could not save document settings.": {
    fr: "Impossible d’enregistrer les paramètres du document.",
    ja: "文書の設定を保存できませんでした。",
  },
  "Unsupported emphasis style.": {
    fr: "Style de point d’emphase non pris en charge.",
    ja: "対応していない圏点の種類です。",
  },
  "Document settings are not available in this host.": {
    fr: "Les paramètres du document ne sont pas disponibles dans cette application.",
    ja: "このアプリでは文書の設定を利用できません。",
  },
  "Enter a target width of at least 1 cell.": {
    fr: "Indiquez une largeur d’au moins 1 case.",
    ja: "幅は 1 字分以上を指定してください。",
  },
  "Target is too large (try 40 cells or fewer).": {
    fr: "Largeur trop grande (40 cases au maximum).",
    ja: "幅が大きすぎます（40 字分以下にしてください）。",
  },
  "Select the characters to fit.": {
    fr: "Sélectionnez les caractères à répartir.",
    ja: "字取りする文字を選択してください。",
  },
  "This selection is warichū. Remove warichū before applying jidori (Word ignores eastAsianLayout when fitText is present).": {
    fr: "Cette sélection est en warichū. Retirez le warichū avant d’appliquer le jidori (Word ignore eastAsianLayout en présence de fitText).",
    ja: "この選択範囲は割注です。字取りの前に割注を解除してください（fitText があると Word は eastAsianLayout を無視します）。",
  },
  "Applied jidori (fit to {n} cells; 1 grapheme).": {
    fr: "Jidori appliqué (réparti sur {n} cases ; 1 graphème).",
    ja: "字取りを適用しました（{n} 字分、1 文字）。",
  },
  "Applied jidori (fit to {n} cells; {count} graphemes).": {
    fr: "Jidori appliqué (réparti sur {n} cases ; {count} graphèmes).",
    ja: "字取りを適用しました（{n} 字分、{count} 文字）。",
  },
  "Removed Fit Text / jidori on the selection.": {
    fr: "Ajustement du texte (jidori) retiré de la sélection.",
    ja: "選択範囲の字取り（文字の均等割り付け）を解除しました。",
  },
  "Enter a ruby reading first.": {
    fr: "Saisissez d’abord la lecture du ruby.",
    ja: "先にルビの読みを入力してください。",
  },
  "Word API still loading.": {
    fr: "L’API de Word est encore en cours de chargement.",
    ja: "Word の API を読み込み中です。",
  },
  "Select the base text that should receive a ruby reading.": {
    fr: "Sélectionnez le texte de base qui doit recevoir une lecture ruby.",
    ja: "ルビを振る親文字を選択してください。",
  },
  "Applied ruby.": {
    fr: "Ruby appliqué.",
    ja: "ルビを適用しました。",
  },
  "No ruby found in the selection. Select the base text (or a range that includes the ruby).": {
    fr: "Aucun ruby dans la sélection. Sélectionnez le texte de base (ou une plage contenant le ruby).",
    ja: "選択範囲にルビがありません。親文字（またはルビを含む範囲）を選択してください。",
  },
  "Removed ruby.": {
    fr: "Ruby retiré.",
    ja: "ルビを解除しました。",
  },
  "Ruby base text is empty.": {
    fr: "Le texte de base du ruby est vide.",
    ja: "ルビの親文字が空です。",
  },
  "Ruby reading is empty.": {
    fr: "La lecture du ruby est vide.",
    ja: "ルビの読みが空です。",
  },
  "This selection is warichū. Remove warichū first — nesting ruby is unreliable.": {
    fr: "Cette sélection est en warichū. Retirez-le d’abord : l’imbrication d’un ruby n’est pas fiable.",
    ja: "この選択範囲は割注です。割注の中のルビは安定しないため、先に割注を解除してください。",
  },
  "Missing run property name.": {
    fr: "Nom de propriété de caractère manquant.",
    ja: "文字属性の名前がありません。",
  },
  "Cannot apply tate-chū-yoko.": {
    fr: "Impossible d’appliquer le tate-chū-yoko.",
    ja: "縦中横を適用できません。",
  },
  "The selection changed. Select the text again, then Apply.": {
    fr: "La sélection a changé. Sélectionnez de nouveau le texte, puis cliquez sur « Appliquer ».",
    ja: "選択範囲が変わりました。もう一度テキストを選択して「適用」を押してください。",
  },
  "This selection is warichū. Remove warichū first — Word cannot combine both.": {
    fr: "Cette sélection est en warichū. Retirez-le d’abord : Word ne peut pas combiner les deux.",
    ja: "この選択範囲は割注です。Word では両方を併用できないため、先に割注を解除してください。",
  },
  "This selection has ruby. Remove ruby first, or apply tate-chū-yoko to a separate span.": {
    fr: "Cette sélection porte un ruby. Retirez-le d’abord, ou appliquez le tate-chū-yoko à un autre passage.",
    ja: "この選択範囲にはルビがあります。先にルビを解除するか、別の箇所に縦中横を適用してください。",
  },
  "Applied tate-chū-yoko (visible in vertical text).": {
    fr: "Tate-chū-yoko appliqué (visible en écriture verticale).",
    ja: "縦中横を適用しました（縦書きで表示されます）。",
  },
  "Removed tate-chū-yoko / East Asian layout on the selection.": {
    fr: "Tate-chū-yoko (mise en page asiatique) retiré de la sélection.",
    ja: "選択範囲の縦中横（拡張書式）を解除しました。",
  },
  "Select a short number or letter sequence for tate-chū-yoko.": {
    fr: "Sélectionnez une courte suite de chiffres ou de lettres pour le tate-chū-yoko.",
    ja: "縦中横にする短い数字や英字を選択してください。",
  },
  "This selection crosses a line or paragraph break.": {
    fr: "Cette sélection franchit un saut de ligne ou de paragraphe.",
    ja: "選択範囲が改行や段落をまたいでいます。",
  },
  "Tate-chū-yoko is for short digits or letters in vertical text (for example `12` in `令和12年`), not the surrounding Japanese.": {
    fr: "Le tate-chū-yoko sert aux courts groupes de chiffres ou de lettres en écriture verticale (par ex. `12` dans `令和12年`), pas au japonais qui les entoure.",
    ja: "縦中横は縦書き中の短い数字や英字（例：`令和12年` の `12`）に使います。前後の日本語は含めないでください。",
  },
  "Tate-chū-yoko is for short horizontal digit or letter sequences.": {
    fr: "Le tate-chū-yoko sert aux courtes suites horizontales de chiffres ou de lettres.",
    ja: "縦中横は横並びの短い数字や英字に使います。",
  },
  "A single character is not conventional tate-chū-yoko. Select two digits or letters.": {
    fr: "Un caractère isolé ne se met pas en tate-chū-yoko. Sélectionnez deux chiffres ou lettres.",
    ja: "1 文字だけの縦中横は一般的ではありません。数字か英字を 2 文字選択してください。",
  },
  "This selection is longer than a conventional two-character tate-chū-yoko. Characters may look compressed. Apply anyway?": {
    fr: "Cette sélection dépasse les deux caractères habituels du tate-chū-yoko. Les caractères risquent de paraître comprimés. Appliquer quand même ?",
    ja: "縦中横は通常 2 文字ですが、この選択範囲はそれより長いため、文字がつぶれて見えることがあります。適用しますか？",
  },
  "This selection is too long for conventional tate-chū-yoko.": {
    fr: "Cette sélection est trop longue pour un tate-chū-yoko.",
    ja: "縦中横にするには選択範囲が長すぎます。",
  },
  "The whole paragraph is selected. Warichū must be a span inside the paragraph (leave some body text outside the selection).": {
    fr: "Tout le paragraphe est sélectionné. Le warichū doit être un passage à l’intérieur du paragraphe (laissez du texte courant hors de la sélection).",
    ja: "段落全体が選択されています。割注は段落内の一部にする必要があります（本文を少し選択範囲の外に残してください）。",
  },
  "This selection already has ruby. Remove ruby first, or apply warichū to a separate note span.": {
    fr: "Cette sélection porte déjà un ruby. Retirez-le d’abord, ou appliquez le warichū à une autre note.",
    ja: "この選択範囲にはすでにルビがあります。先にルビを解除するか、別の注に割注を適用してください。",
  },
  "Applied warichū (two lines in one).": {
    fr: "Warichū appliqué (deux lignes en une).",
    ja: "割注を適用しました（1 行に 2 行組）。",
  },
  "Removed warichū / East Asian layout on the selection.": {
    fr: "Warichū (mise en page asiatique) retiré de la sélection.",
    ja: "選択範囲の割注（拡張書式）を解除しました。",
  },
  "Select text first.": {
    fr: "Sélectionnez d’abord du texte.",
    ja: "先にテキストを選択してください。",
  },
  "Kaeriten · 返り点": {
    fr: "Kaeriten · 返り点",
    ja: "返り点",
  },
  "Render return marks in the selection or document. Unrender restores ㆒㆑. Empty selection = whole document.": {
    fr: "Met en forme les marques de retour de la sélection ou du document. L’annulation du rendu rétablit ㆒㆑. Sans sélection : tout le document.",
    ja: "選択範囲または文書の返り点を整形します。「整形を解除」で ㆒㆑ に戻ります。選択がなければ文書全体が対象です。",
  },
  "Render": {
    fr: "Rendu",
    ja: "整形",
  },
  "Unrender": {
    fr: "Annuler le rendu",
    ja: "整形を解除",
  },
  "Compound": {
    fr: "Composées",
    ja: "複合",
  },
  "If you opened this from <strong>Add-ins</strong>, Word only shows a preview. Open a document, then <strong>Home → Kaeriten → Kaeriten pane</strong>.": {
    fr: "Si vous avez ouvert ce volet depuis <strong>Compléments</strong>, Word n’affiche qu’un aperçu. Ouvrez un document, puis <strong>Accueil → Kaeriten → Volet Kaeriten</strong>.",
    ja: "<strong>アドイン</strong>画面から開いた場合、Word はプレビューを表示するだけです。文書を開いてから、<strong>ホーム → 返り点 → 返り点パネル</strong> を選んでください。",
  },
  "Warichū · 割注": {
    fr: "Warichū · 割注",
    ja: "割注",
  },
  "Select only the annotation text, not the whole paragraph.": {
    fr: "Sélectionnez seulement le texte de l’annotation, pas tout le paragraphe.",
    ja: "段落全体ではなく、注の部分だけを選択してください。",
  },
  "Apply": {
    fr: "Appliquer",
    ja: "適用",
  },
  "Remove": {
    fr: "Retirer",
    ja: "解除",
  },
  "Tate-chū-yoko · 縦中横": {
    fr: "Tate-chū-yoko · 縦中横",
    ja: "縦中横",
  },
  "Short digits or letters in vertical text (e.g. 12 in 令和12年).": {
    fr: "Courts groupes de chiffres ou de lettres en écriture verticale (par ex. 12 dans 令和12年).",
    ja: "縦書き中の短い数字や英字に使います（例：令和12年 の 12）。",
  },
  "Apply anyway": {
    fr: "Appliquer quand même",
    ja: "このまま適用",
  },
  "Cancel": {
    fr: "Annuler",
    ja: "キャンセル",
  },
  "Emphasis · 圏点": {
    fr: "Emphase · 圏点",
    ja: "圏点",
  },
  "Choose a mark, then Apply. “Set as document default” does not rewrite existing marks.": {
    fr: "Choisissez une marque, puis « Appliquer ». « Définir par défaut pour le document » ne modifie pas les marques existantes.",
    ja: "圏点の種類を選んで「適用」を押します。「文書の既定にする」は既存の圏点を変えません。",
  },
  "Set as document default": {
    fr: "Définir par défaut pour le document",
    ja: "文書の既定にする",
  },
  "Ruby · ルビ": {
    fr: "Ruby · ルビ",
    ja: "ルビ",
  },
  "Select the base characters, enter the reading, then Apply.": {
    fr: "Sélectionnez les caractères de base, saisissez la lecture, puis « Appliquer ».",
    ja: "親文字を選択し、読みを入力して「適用」を押します。",
  },
  "Jidori · 字取り": {
    fr: "Jidori · 字取り",
    ja: "字取り",
  },
  "Fit the selection to N full-width cells (Word Fit Text).": {
    fr: "Répartit la sélection sur N cases pleine chasse (ajustement du texte de Word).",
    ja: "選択範囲を全角 N 字分に収めます（Word の均等割り付け）。",
  },
  "Cells": {
    fr: "Cases",
    ja: "字数",
  },
  "Characters": {
    fr: "Caractères",
    ja: "文字",
  },
  "Insert a composer drawing, or copy canonical Unicode (說㆒㆑者). Desktop Word for composed insert.": {
    fr: "Insère un caractère dessiné par le compositeur, ou copie l’Unicode canonique (說㆒㆑者). L’insertion exige Word pour ordinateur.",
    ja: "組み立てツールで作った文字を挿入するか、正規の Unicode 表記（說㆒㆑者）をコピーします。挿入にはデスクトップ版 Word が必要です。",
  },
  "Insert composed": {
    fr: "Insérer le caractère composé",
    ja: "組み立てた文字を挿入",
  },
  "Copy plain text": {
    fr: "Copier le texte brut",
    ja: "プレーンテキストをコピー",
  },
  "About marinaMoji": {
    fr: "À propos de marinaMoji",
    ja: "marinaMoji について",
  },
  "Help for Kaeriten": {
    fr: "Aide sur les kaeriten",
    ja: "返り点のヘルプ",
  },
  "Compound adjacent marks (一/レ)": {
    fr: "Accoler les marques voisines (一/レ)",
    ja: "隣り合う返り点をまとめる（一/レ）",
  },
  "Help for Warichū": {
    fr: "Aide sur le warichū",
    ja: "割注のヘルプ",
  },
  "Help for Tate-chū-yoko": {
    fr: "Aide sur le tate-chū-yoko",
    ja: "縦中横のヘルプ",
  },
  "Help for Emphasis": {
    fr: "Aide sur les points d’emphase",
    ja: "圏点のヘルプ",
  },
  "Emphasis mark style": {
    fr: "Style de point d’emphase",
    ja: "圏点の種類",
  },
  "Help for Ruby": {
    fr: "Aide sur le ruby",
    ja: "ルビのヘルプ",
  },
  "Ruby reading": {
    fr: "Lecture du ruby",
    ja: "ルビの読み",
  },
  "Help for Jidori": {
    fr: "Aide sur le jidori",
    ja: "字取りのヘルプ",
  },
  "Target cell count": {
    fr: "Nombre de cases voulu",
    ja: "字取りの字数",
  },
  "Help for Characters": {
    fr: "Aide sur les caractères",
    ja: "文字のヘルプ",
  },
  "Paste the composed drawing here": {
    fr: "Collez ici le caractère composé",
    ja: "組み立てた文字をここに貼り付け",
  },
  "Export text for manual copy": {
    fr: "Texte exporté, à copier à la main",
    ja: "手動コピー用の書き出しテキスト",
  },
  "Automatic copy failed. Open the Kaeriten pane and use “Copy plain text” there.": {
    fr: "La copie automatique a échoué. Ouvrez le volet Kaeriten et utilisez « Copier le texte brut ».",
    ja: "自動コピーに失敗しました。Kaeriten パネルを開き、「プレーンテキストをコピー」を使ってください。",
  },
};

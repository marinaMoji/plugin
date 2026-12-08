/* global Office */

/**
 * A ribbon command has no pane, so what it has to say goes in a small dialog.
 */

/** Said when a ribbon Copy plain could not reach the clipboard. */
const COPY_FAILED = {
  en: "Automatic copy failed. Open the Kaeriten pane and use “Copy plain text” there.",
  fr: "La copie automatique a échoué. Ouvrez le volet Kaeriten et utilisez « Copier le texte brut ».",
  ja: "自動コピーに失敗しました。Kaeriten パネルを開き、「プレーンテキストをコピー」を使ってください。",
};

export function copyFailedMessage() {
  let tag = "";
  try {
    tag = Office?.context?.displayLanguage || "";
  } catch {
    /* Office not loaded */
  }
  return COPY_FAILED[String(tag).slice(0, 2).toLowerCase()] || COPY_FAILED.en;
}

/**
 * Show |message| and resolve once the dialog is gone (or could not be opened).
 * The text may quote the document, so it travels in the URL fragment, which is
 * never sent to the server.
 */
export function showRibbonMessage(message) {
  return new Promise((resolve) => {
    const giveUp = (why) => {
      console.warn("marinaMoji:", why);
      resolve();
    };
    try {
      const url = new URL("message.html", window.location.href);
      url.search = "";
      url.hash = new URLSearchParams({ m: String(message).slice(0, 600) }).toString();
      Office.context.ui.displayDialogAsync(
        url.href,
        { height: 25, width: 30, displayInIframe: true },
        (result) => {
          if (result.status !== Office.AsyncResultStatus.Succeeded) {
            giveUp(result.error?.message || "could not open the message dialog");
            return;
          }
          const dialog = result.value;
          dialog.addEventHandler(Office.EventType.DialogMessageReceived, () => {
            dialog.close();
            resolve();
          });
          // Closed with the window's own button.
          dialog.addEventHandler(Office.EventType.DialogEventReceived, () => resolve());
        }
      );
    } catch (err) {
      giveUp(err);
    }
  });
}

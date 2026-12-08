/* global Office, Word */

import { t } from "./i18n.js";
import { wordEnumsReady } from "./wordEnums.js";
import { quitWordHint } from "./platform.js";

export function catalogHint() {
  return t(
    "Add-ins shows a preview only — Word is not connected here. Open a document, then Home → Kaeriten → Kaeriten pane."
  );
}

function timeoutHint() {
  return t(
    "Word did not connect. Check your internet connection, {quit}, then reopen the pane from Home → Kaeriten.",
    { quit: quitWordHint() }
  );
}

function hostConnected() {
  try {
    return !!(Office?.context?.host);
  } catch {
    return false;
  }
}

function wordApiAvailable() {
  return wordEnumsReady();
}

/**
 * Wait until Word has finished loading Office.js (onReady can be slow on Mac).
 */
export function whenOfficeReady(timeoutMs = 45000, { onSlow } = {}) {
  return new Promise((resolve, reject) => {
    if (typeof Office === "undefined") {
      reject(
        new Error(t("Office.js did not load. Check your internet connection and restart Word."))
      );
      return;
    }

    if (hostConnected()) {
      resolve(Office.context);
      return;
    }

    let settled = false;
    const finish = (fn) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      clearInterval(poll);
      clearTimeout(catalogTimer);
      fn();
    };

    const catalogTimer = setTimeout(() => {
      if (!hostConnected() && !wordApiAvailable()) {
        onSlow?.(catalogHint());
      }
    }, 6000);

    const poll = setInterval(() => {
      if (hostConnected() || wordApiAvailable()) {
        finish(() => resolve(Office.context || {}));
      }
    }, 250);

    const onWindowReady = () => {
      if (hostConnected() || wordApiAvailable()) {
        finish(() => resolve(Office.context || {}));
      }
    };
    window.addEventListener("mm-office-ready", onWindowReady);

    const timer = setTimeout(() => {
      window.removeEventListener("mm-office-ready", onWindowReady);
      const msg =
        !hostConnected() && !wordApiAvailable()
          ? catalogHint()
          : timeoutHint();
      finish(() => reject(new Error(msg)));
    }, timeoutMs);

    try {
      const ready = Office.onReady((info) => {
        window.removeEventListener("mm-office-ready", onWindowReady);
        if (info.host && Office.HostType && info.host !== Office.HostType.Word) {
          finish(() => reject(new Error(t("Open this add-in from Microsoft Word."))));
          return;
        }
        finish(() => resolve(info));
      });
      if (ready && typeof ready.then === "function") {
        ready
          .then((info) => {
            window.removeEventListener("mm-office-ready", onWindowReady);
            if (
              info?.host &&
              Office.HostType &&
              info.host !== Office.HostType.Word
            ) {
              finish(() => reject(new Error(t("Open this add-in from Microsoft Word."))));
              return;
            }
            finish(() => resolve(info || Office.context || {}));
          })
          .catch(() => {
            /* callback path or poll will handle */
          });
      }
    } catch {
      /* poll / window event */
    }
  });
}

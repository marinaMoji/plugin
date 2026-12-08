/* global Office, Word */

import {
  runRenderKaeriten,
  runUnrenderKaeriten,
  runCopyPlainText,
  runComposedInsert,
  runComposedInsertFromText,
  runEmphasisApply,
  runEmphasisRemove,
  runEmphasisSetDefault,
  getEmphasisDefaultStyle,
  listEmphasisStyles,
  runWarichuApply,
  runWarichuRemove,
  runTatechuyokoApply,
  runTatechuyokoRemove,
  runRubyApply,
  runRubyRemove,
  runJidoriApply,
  runJidoriRemove,
} from "../actions.js";
import { whenOfficeReady, catalogHint } from "../officeReady.js";
import { t, translateDom } from "../i18n.js";
import {
  pasteBoxMessage,
  notADrawingMessage,
} from "../wordComposedInsert.js";
import {
  getCompoundTouch,
  setCompoundTouch,
} from "../wordRuntimeOpts.js";
import { fetchUpdateInfo, showUpdateBanner } from "../updateCheck.js";

const HELP_URL = "https://marinamoji.crcao.fr";

let statusFadeTimer = null;

function setStatus(text, kind) {
  const el = document.getElementById("status");
  if (!el) return;
  if (statusFadeTimer) {
    clearTimeout(statusFadeTimer);
    statusFadeTimer = null;
  }
  const msg = text || t("Ready");
  el.textContent = msg;
  el.dataset.kind = kind || "";

  const hint = document.getElementById("launch-hint");
  if (hint) {
    hint.hidden = msg !== catalogHint();
  }

  if (kind === "ok" && msg !== t("Ready")) {
    statusFadeTimer = setTimeout(() => {
      if (el.textContent === msg) {
        el.textContent = t("Ready");
        el.dataset.kind = "";
      }
    }, 4500);
  }
}

function showApp() {
  const boot = document.getElementById("boot");
  const app = document.getElementById("app");
  if (boot) boot.hidden = true;
  if (app) app.hidden = false;
}

function wire(id, fn, doneMsg) {
  const btn = document.getElementById(id);
  if (!btn) return;
  btn.addEventListener("click", async () => {
    try {
      window.focus();
    } catch {
      /* optional */
    }
    btn.disabled = true;
    setStatus(t("Working…"));
    try {
      await whenOfficeReady();
      const result = await fn();
      const msg =
        (typeof result === "string" && result) || doneMsg || t("Done.");
      setStatus(msg, "ok");
      if (msg === pasteBoxMessage()) {
        const paste = document.getElementById("composed-paste");
        if (paste) {
          paste.hidden = false;
          paste.value = "";
          paste.focus();
        }
      }
      // Copy plain returns a message only when the copy failed.
      if (id === "btn-plain" && result) {
        const box = document.getElementById("export-copy");
        if (box && !box.hidden) {
          box.focus();
          box.select();
        }
      }
      if (id === "btn-render" || id === "btn-unrender") {
        refreshScopeIndicator();
      }
    } catch (err) {
      const msg = String((err && err.message) || err);
      if (msg === t("Cancelled.")) {
        setStatus(msg, "ok");
      } else {
        console.error("marinaMoji:", err);
        setStatus(msg, "err");
      }
    } finally {
      btn.disabled = false;
    }
  });
}

/**
 * Yes/no inside the pane (Word add-ins block window.confirm: on Windows it
 * returns false at once). Uses the #<prefix>-confirm block in taskpane.html.
 * @returns {Promise<boolean>}
 */
function confirmInPane(prefix, message) {
  const box = document.getElementById(`${prefix}-confirm`);
  const msgEl = document.getElementById(`${prefix}-confirm-msg`);
  const yes = document.getElementById(`btn-${prefix}-confirm-yes`);
  const no = document.getElementById(`btn-${prefix}-confirm-no`);
  if (!box || !msgEl || !yes || !no) return Promise.resolve(false);
  return new Promise((resolve) => {
    msgEl.textContent = message;
    box.hidden = false;
    setStatus(t("Waiting for your answer…"), "warn");
    const done = (answer) => {
      box.hidden = true;
      yes.removeEventListener("click", onYes);
      no.removeEventListener("click", onNo);
      setStatus(t("Working…"));
      resolve(answer);
    };
    const onYes = () => done(true);
    const onNo = () => done(false);
    yes.addEventListener("click", onYes);
    no.addEventListener("click", onNo);
    yes.focus();
  });
}

function wireHelpPops() {
  document.querySelectorAll(".info-btn[data-help]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("aria-controls");
      const panel = id && document.getElementById(id);
      if (!panel) return;
      const open = panel.hidden;
      document.querySelectorAll(".help-pop").forEach((p) => {
        p.hidden = true;
      });
      document.querySelectorAll(".info-btn").forEach((b) => {
        b.setAttribute("aria-expanded", "false");
      });
      if (open) {
        panel.hidden = false;
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  const helpBtn = document.getElementById("btn-help");
  if (helpBtn) {
    helpBtn.addEventListener("click", () => {
      try {
        window.open(HELP_URL, "_blank", "noopener,noreferrer");
      } catch {
        setStatus(t("Open {url} in a browser.", { url: HELP_URL }), "warn");
      }
    });
  }
}

async function refreshScopeIndicator() {
  const el = document.getElementById("scope-indicator");
  if (!el) return;
  try {
    await whenOfficeReady(3000);
    if (typeof Word === "undefined" || !Word.run) {
      el.textContent = t("Scope: —");
      return;
    }
    await Word.run(async (context) => {
      const selection = context.document.getSelection();
      selection.load("text");
      await context.sync();
      const sel = (selection.text || "").trim();
      if (!sel) {
        el.textContent = t("Scope: entire document");
      } else {
        const preview =
          sel.length > 24 ? `${[...sel].slice(0, 24).join("")}…` : sel;
        el.textContent = t("Scope: selection ({preview})", { preview });
      }
    });
  } catch {
    el.textContent = t("Scope: selection or entire document");
  }
}

function wireSelectionChanged() {
  try {
    if (
      typeof Office !== "undefined" &&
      Office.context &&
      Office.context.document &&
      Office.EventType &&
      Office.EventType.DocumentSelectionChanged
    ) {
      Office.context.document.addHandlerAsync(
        Office.EventType.DocumentSelectionChanged,
        () => refreshScopeIndicator()
      );
    }
  } catch {
    /* optional */
  }
}

function wireCompoundTouch() {
  const box = document.getElementById("opt-compound-touch");
  if (!box) return;
  box.checked = getCompoundTouch();
  box.addEventListener("change", () => {
    setCompoundTouch(box.checked);
    setStatus(
      box.checked
        ? t("Compound marks will touch on next Render.")
        : t("Normal compound spacing on next Render."),
      "ok"
    );
  });
}

function fillEmphasisStyleSelect() {
  const select = document.getElementById("opt-emphasis-style");
  if (!select) return;
  const opts = listEmphasisStyles();
  const current = getEmphasisDefaultStyle();
  select.innerHTML = "";
  for (const row of opts) {
    const opt = document.createElement("option");
    opt.value = row.id;
    opt.textContent = row.label;
    if (row.id === current) opt.selected = true;
    select.appendChild(opt);
  }
}

function wireAll() {
  wireCompoundTouch();
  fillEmphasisStyleSelect();

  wire(
    "btn-render",
    async () => {
      const { newCount, viewCount, composedCount } = await runRenderKaeriten();
      if (composedCount > 0 && newCount === 0 && viewCount === 0) {
        return composedCount === 1
          ? t("Resized 1 composed character.")
          : t("Resized {n} composed characters.", { n: composedCount });
      }
      if (newCount > 0) {
        return newCount === 1
          ? t("Formatted 1 kaeriten group.")
          : t("Formatted {n} kaeriten groups.", { n: newCount });
      }
      if (viewCount > 0) return t("Updated kaeriten views in scope.");
      return t("Done.");
    },
    null
  );
  wire(
    "btn-unrender",
    async () => {
      const n = await runUnrenderKaeriten();
      return n === 1
        ? t("Restored 1 kaeriten view.")
        : t("Restored {n} kaeriten views.", { n });
    },
    null
  );

  wire("btn-warichu-apply", runWarichuApply, null);
  wire("btn-warichu-remove", runWarichuRemove, null);
  wire(
    "btn-tate-apply",
    () => runTatechuyokoApply({ confirm: (msg) => confirmInPane("tate", msg) }),
    null
  );
  wire("btn-tate-remove", runTatechuyokoRemove, null);

  wire(
    "btn-emphasis-apply",
    async () => {
      const styleSelect = document.getElementById("opt-emphasis-style");
      const styleId = styleSelect
        ? styleSelect.value
        : getEmphasisDefaultStyle();
      return runEmphasisApply(styleId);
    },
    null
  );
  wire("btn-emphasis-remove", runEmphasisRemove, null);

  const defBtn = document.getElementById("btn-emphasis-default");
  if (defBtn) {
    defBtn.addEventListener("click", async () => {
      defBtn.disabled = true;
      try {
        await whenOfficeReady();
        const styleSelect = document.getElementById("opt-emphasis-style");
        const styleId = styleSelect
          ? styleSelect.value
          : getEmphasisDefaultStyle();
        setStatus(await runEmphasisSetDefault(styleId), "ok");
      } catch (err) {
        setStatus(String((err && err.message) || err), "err");
      } finally {
        defBtn.disabled = false;
      }
    });
  }

  wire(
    "btn-ruby-apply",
    async () => {
      const input = document.getElementById("opt-ruby-reading");
      return runRubyApply(input ? input.value : "");
    },
    null
  );
  wire("btn-ruby-remove", runRubyRemove, null);

  wire(
    "btn-jidori-apply",
    async () => {
      const input = document.getElementById("opt-jidori-n");
      return runJidoriApply(input ? Number(input.value) : 5);
    },
    null
  );
  wire("btn-jidori-remove", runJidoriRemove, null);

  wire("btn-plain", runCopyPlainText, t("Copied plain text."));
  wire("btn-composed-insert", runComposedInsert, null);

  const pasteBox = document.getElementById("composed-paste");
  if (pasteBox) {
    pasteBox.addEventListener("paste", async (event) => {
      const text =
        event.clipboardData && event.clipboardData.getData("text/plain");
      event.preventDefault();
      try {
        await whenOfficeReady();
        const msg = await runComposedInsertFromText(text || "");
        const inserted = msg !== notADrawingMessage();
        setStatus(msg, inserted ? "ok" : "err");
        if (inserted) pasteBox.hidden = true;
      } catch (err) {
        setStatus(String((err && err.message) || err), "err");
      }
    });
  }
}

function checkUpdatesQuietly() {
  fetchUpdateInfo()
    .then((info) => {
      if (!info || !info.show) return;
      showUpdateBanner(document.getElementById("app"), info);
    })
    .catch(() => {});
}

function onReady() {
  translateDom();
  fillEmphasisStyleSelect();
  refreshScopeIndicator();
  wireSelectionChanged();
  setStatus(t("Ready"), "ok");
  checkUpdatesQuietly();
}

function initUi() {
  translateDom();
  showApp();
  wireHelpPops();
  wireAll();
  setStatus(t("Connecting to Word…"));
  whenOfficeReady(45000, {
    onSlow: (hint) => setStatus(hint, "err"),
  })
    .then(onReady)
    .catch((err) => setStatus(String(err.message || err), "err"));
  window.addEventListener("mm-office-ready", () => {
    whenOfficeReady(5000).then(onReady).catch(() => {});
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initUi);
} else {
  initUi();
}

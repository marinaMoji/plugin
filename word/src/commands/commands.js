/* global Office */

import {
  runRenderKaeriten,
  runUnrenderKaeriten,
  runCopyPlainText,
} from "../actions.js";
import { whenOfficeReady } from "../officeReady.js";

// commands.html loads office.js asynchronously, so when this file runs
// `Office` may still be the stub the page created (no onReady). Calling
// Office.onReady here would throw and stop the file before the handlers are
// registered, so wait through whenOfficeReady (which tolerates the stub).
let officeReadyPromise = null;
function officeReady() {
  if (!officeReadyPromise) {
    officeReadyPromise = whenOfficeReady(45000).catch((err) => {
      officeReadyPromise = null;
      throw err;
    });
  }
  return officeReadyPromise;
}

function notify(event, message) {
  if (message) console.warn("marinaMoji:", message);
  try {
    event?.completed?.();
  } catch {
    /* event already completed */
  }
}

async function ribbonCall(event, fn) {
  try {
    await officeReady();
    const result = await fn();
    // Copy plain returns a message when it could not reach the clipboard;
    // the ribbon has no pane to show it in.
    notify(event, typeof result === "string" ? result : null);
  } catch (err) {
    console.error("marinaMoji:", err);
    notify(event, String((err && err.message) || err));
  }
}

export async function renderKaeriten(event) {
  await ribbonCall(event, runRenderKaeriten);
}
export async function unrenderKaeriten(event) {
  await ribbonCall(event, runUnrenderKaeriten);
}
export async function refreshKaeriten(event) {
  await ribbonCall(event, runRenderKaeriten);
}
export async function copyPlainText(event) {
  await ribbonCall(event, runCopyPlainText);
}

const handlers = {
  renderKaeriten,
  unrenderKaeriten,
  refreshKaeriten,
  copyPlainText,
};

// ExecuteFunction looks the handlers up as globals.
for (const [name, handler] of Object.entries(handlers)) {
  globalThis[name] = handler;
}

// Newer Word builds also look handlers up through Office.actions.
function associateActions() {
  try {
    if (typeof Office === "undefined" || !Office.actions?.associate) return;
    for (const [name, handler] of Object.entries(handlers)) {
      Office.actions.associate(name, handler);
    }
  } catch (err) {
    console.warn("marinaMoji: Office.actions.associate unavailable:", err);
  }
}

officeReady().then(associateActions, (err) =>
  console.warn("marinaMoji: Office.js not ready for ribbon commands:", err)
);

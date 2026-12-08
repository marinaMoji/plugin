/**
 * Ribbon commands report through a dialog.
 */
import assert from "node:assert/strict";
import { copyFailedMessage, showRibbonMessage } from "../src/commands/ribbonMessage.js";

const handlers = {};
let openedUrl = "";
let closed = false;
globalThis.window = { location: { href: "https://example.test/word/commands.html?x=1" } };
globalThis.Office = {
  AsyncResultStatus: { Succeeded: "ok" },
  EventType: { DialogMessageReceived: "msg", DialogEventReceived: "event" },
  context: {
    displayLanguage: "ja-JP",
    ui: {
      displayDialogAsync(url, _options, done) {
        openedUrl = url;
        done({
          status: "ok",
          value: {
            addEventHandler: (type, fn) => (handlers[type] = fn),
            close: () => (closed = true),
          },
        });
      },
    },
  },
};

assert.ok(copyFailedMessage().startsWith("自動コピー"));

const shown = showRibbonMessage("Could not render “漢㆒”.");
const url = new URL(openedUrl);
assert.equal(url.pathname, "/word/message.html");
assert.equal(url.search, "", "document text must not reach the server");
assert.equal(new URLSearchParams(url.hash.slice(1)).get("m"), "Could not render “漢㆒”.");
handlers.msg();
await shown;
assert.ok(closed);

// No dialog support: the command must still finish.
globalThis.Office.context.ui = undefined;
await showRibbonMessage("x");

console.log("test_ribbon_message: ok");

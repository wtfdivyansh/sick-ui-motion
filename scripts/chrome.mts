import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

type Answer = { result: { value: never }; exceptionDetails?: { exception?: { description?: string } }; data: string };
/** Opens a page in Chrome, runs a script in it, and takes a picture if asked for one. */
export async function chrome<T>(html: string, width: number, height: number, script: string, picture?: string): Promise<T> {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "icons-")), page = path.join(folder, "page.html"), port = 20000 + Math.floor(Math.random() * 40000);
  fs.writeFileSync(page, html);
  const browser = spawn(process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${folder}/profile`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
  try {
    let target: { webSocketDebuggerUrl: string } | undefined;
    for (let i = 0; i < 60 && !target; i++) {
      await new Promise((done) => setTimeout(done, 250));
      target = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((all) => all.find((one: { type: string }) => one.type === "page")).catch(() => undefined);
    }
    if (!target) throw new Error("Chrome did not start");
    const socket = new WebSocket(target.webSocketDebuggerUrl), waiting = new Map<number, (value: Answer) => void>();
    let loaded = () => {}, last = 0;
    const ready = new Promise<void>((done) => (loaded = done));
    await new Promise((done) => (socket.onopen = done));
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      if (message.id) waiting.get(message.id)?.(message.result ?? message);
      else if (message.method === "Page.loadEventFired") loaded();
    };
    const call = (method: string, params = {}) => new Promise<Answer>((done) => (waiting.set(++last, done), socket.send(JSON.stringify({ id: last, method, params }))));
    await call("Page.enable");
    await call("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    await call("Page.navigate", { url: `file://${page}` });
    await ready;
    const { result, exceptionDetails } = await call("Runtime.evaluate", { expression: script, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? "The page failed");
    if (picture) fs.writeFileSync(picture, Buffer.from((await call("Page.captureScreenshot", { format: "png" })).data, "base64"));
    socket.close();
    return result.value;
  } finally {
    browser.kill();
  }
}

import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { buildCapturePlayerRuntime } from "../vendor/tourkit/tooling/build-capture-studio.mjs";

const require = createRequire(new URL("../vendor/tourkit/package.json", import.meta.url));
const jiti = require("jiti").createJiti(import.meta.url);
const kit = new URL("../vendor/tourkit/", import.meta.url);
const recording = new URL("../docs/tutorials/captures/wordpress-6.8.3/", import.meta.url);

const { importBrowserCapture } = await jiti.import(fileURLToPath(new URL("browser-capture/archive.ts", kit)));
const { browserCaptureInteractiveHtml } = await jiti.import(fileURLToPath(new URL("browser-capture-export/interactive.ts", kit)));
const [capture, runtime, wordpressLicense, tourkitLicense] = await Promise.all([
  readFile(new URL("lesson.tourkit", recording)).then(importBrowserCapture),
  buildCapturePlayerRuntime(),
  readFile(new URL("wordpress-license.txt", recording), "utf8"),
  readFile(new URL("LICENSE", kit), "utf8"),
]);

const notices = `${wordpressLicense}\n\nTourKit\n${tourkitLicense}`.replaceAll("-->", "--&gt;");
process.stdout.write(`${browserCaptureInteractiveHtml(capture, runtime)}\n<!--\n${notices}\n-->\n`);

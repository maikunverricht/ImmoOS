// Nach jeder Änderung an index.html: lässt sich das JavaScript noch lesen, ist die Datei vollständig?
// OneDrive kann Dateien halb geschrieben liegen lassen, deshalb auch die Prüfung auf das Dateiende.
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import vm from "node:vm";

let ein = {};
try { ein = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch {}
const datei = ein.tool_input?.file_path;
if (datei && basename(datei) !== "index.html") process.exit(0);

const html = readFileSync(datei || join(process.env.CLAUDE_PROJECT_DIR || ".", "index.html"), "utf8");
const fehler = [];
if (!html.trimEnd().endsWith("</html>")) fehler.push("Datei endet nicht mit </html>, vermutlich abgeschnitten.");
for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
  const zeile = html.slice(0, m.index).split("\n").length;
  try { new vm.Script(m[1], { filename: "index.html", lineOffset: zeile - 1 }); }
  catch (e) { fehler.push(String(e.stack).split("\n").slice(0, 3).join(" ")); }
}
if (fehler.length) { console.error("index.html ist fehlerhaft:\n" + fehler.join("\n")); process.exit(2); }

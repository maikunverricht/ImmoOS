// Das Repo ist öffentlich: Bestandsdateien und Kontoauszüge dürfen nicht in einen Commit.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

let ein = {};
try { ein = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch {}
const befehl = ein.tool_input?.command || "";
const VERBOTEN = /immotool-daten[^/]*\.json$|\.(csv|pdf|xlsx?|docx?)$/i;
const stopp = t => { console.error(t + " Das Repo ist öffentlich, solche Dateien bleiben draußen."); process.exit(2); };

if (/\bgit\b[^|;&]*\badd\b/.test(befehl)) {
  const treffer = befehl.split(/\s+/).map(t => t.replace(/["']/g, "")).filter(t => VERBOTEN.test(t));
  if (treffer.length) stopp("Nicht hinzufügen: " + treffer.join(", ") + ".");
}
if (/\bgit\b[^|;&]*\bcommit\b/.test(befehl)) {
  let liste = "";
  try { liste = execFileSync("git", ["status", "--porcelain", "-z"], { encoding: "utf8", cwd: ein.cwd || process.cwd() }); } catch {}
  const treffer = liste.split("\0").filter(z => z && z[0] !== "D" && !z.startsWith("??")).map(z => z.slice(3)).filter(d => VERBOTEN.test(d));
  if (treffer.length) stopp("Vorgemerkt sind Datendateien: " + treffer.join(", ") + ".");
}

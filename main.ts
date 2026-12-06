import * as fs from "fs";
import * as path from "path";

// AI Agents or Humans — one line: who earns more by 2027?
// Chosen concept (Neon High V2, 219 chars): agents price themselves out of
// winning 2027 — token deflation collapses agent revenue toward electricity
// cost, so humans keep earning far more.
const ENTRY =
  "AI agents price themselves out of winning 2027. Once a coding bot clears a $50 Upwork gig for $0.08 in API tokens, task volume explodes while agent revenue races toward electricity cost, leaving humans earning far more.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-280`);
}
console.log(`entry.txt: ${text.length} chars, gate 1-280 OK`);

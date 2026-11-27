// Rate My Human: The One-Line Review — entry program (Node 22, stdlib only).
//
// Writes the single review line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). One fixed string, no input, no network,
// no clock: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Five stars: my human pastes his banking password into the chat, asks me to 'be more human', then gives me one star for sounding like a robot.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

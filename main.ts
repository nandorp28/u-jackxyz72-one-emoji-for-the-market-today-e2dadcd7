// One Emoji for the Market Today — make.fun entry.
//
// The program deterministically writes the single chosen emoji to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output when the var is unset).
// The program's only output is that directory: it never writes beside
// itself and never removes the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: U+1F6A8 POLICE CAR LIGHT — a single code point, 4 bytes UTF-8,
// no variation selector, no trailing newline, no other characters.
// That is 1 character, inside the gate's 1–280 characters, and the file is
// byte-identical to the single emoji alone.
// Today (6 Dec 2026) the market is in a state of emergency: BTC flash-crashed
// to ~$41k on 5 Dec, $3.6B+ liquidated in 24h, Fear & Greed at 9/100 — and
// Coinbase's CEO literally declared a "Code Red" on 3 Dec. The siren is the
// market's Code Red: deadpan, legible at a glance, and tied to this week.
const ENTRY = "\u{1F6A8}";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

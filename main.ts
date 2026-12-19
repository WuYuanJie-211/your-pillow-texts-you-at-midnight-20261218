import { mkdir, writeFile, chmod, readFile, stat } from "node:fs/promises";
import { dirname } from "node:path";

// Midnight flip check: the sleeper keeps hunting for the cool side,
// but the pillow has already clocked out. The joke lands because
// the retirement happened twenty minutes ago — every flip since
// then has been negotiating with a warm, resigned cushion. The
// line is assembled from its two clauses so the comma pivot stays
// explicit, then validated as a single trimmed sentence.
const flipClause = "Flip me over all you want";
const retiredClause = "the cool side retired twenty minutes ago.";
const entry = `${flipClause}, ${retiredClause}`;

const out = process.env.ENTRY_OUT || "/output/entry.txt";

function assertEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length out of range: ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
}

async function main(): Promise<void> {
  assertEntry(entry);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, entry, "utf8");
  await chmod(out, 0o644);
  const back = await readFile(out, "utf8");
  assertEntry(back);
  if (back !== entry) {
    throw new Error("read-back mismatch");
  }
  const st = await stat(out);
  const mode = st.mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`unexpected mode: ${mode.toString(8)}`);
  }
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});

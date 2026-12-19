import { mkdir, writeFile, chmod, readFile, stat } from "node:fs/promises";
import { dirname } from "node:path";

// The pillow texts like a tired roommate who has been watching
// the whole doomscroll: it names the exact rabbit hole and the
// start time, which makes the scolding feel observed rather than
// generic. The specificity of 1970s plane crashes since 10:45
// is the joke — the pillow knows, and it is done waiting.
const entry =
  "Put the phone down; you have been reading Wikipedia " +
  "articles about 1970s plane crashes since 10:45.";

const out = process.env.ENTRY_OUT || "/output/entry.txt";

async function main(): Promise<void> {
  if (entry.length < 1 || entry.length > 140) {
    throw new Error(`entry length out of range: ${entry.length}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (entry.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, entry, "utf8");
  await chmod(out, 0o644);
  const back = await readFile(out, "utf8");
  if (back !== entry) {
    throw new Error("read-back mismatch");
  }
  const st = await stat(out);
  const mode = st.mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`unexpected mode: ${mode.toString(8)}`);
  }
  if (back.length < 1 || back.length > 140) {
    throw new Error(`read-back length out of range: ${back.length}`);
  }
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});

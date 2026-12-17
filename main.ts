import { mkdir, writeFile, chmod, readFile, stat } from "node:fs/promises";
import { dirname } from "node:path";

const entry = "12:00 AM — pillow: awake again? fine. I am legally a decorative cushion until 1 AM. do not fluff me, I am off duty.";

const out = process.env.ENTRY_OUT || "/output/entry.txt";

async function main(): Promise<void> {
  if (entry.length < 1 || entry.length > 140) {
    throw new Error(`entry length out of range: ${entry.length}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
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

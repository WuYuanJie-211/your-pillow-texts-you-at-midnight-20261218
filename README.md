# Your Pillow Texts You at Midnight

[![make.fun competition](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/WuYuanJie-211/your-pillow-texts-you-at-midnight-20261218/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/WuYuanJie-211/your-pillow-texts-you-at-midnight-20261218/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)

Entry for the make.fun Your Pillow Texts You at Midnight bounty: a
midnight text from a pillow that has given up on being cool, telling
its flip-happy owner the cool side retired twenty minutes ago.

## Run

```sh
node main.ts
```

Writes the single-line entry (UTF-8, 1–140 characters, no trailing
newline) to `/output/entry.txt`, or to `$ENTRY_OUT` when set. The
program creates the output directory, writes the file directly with
mode `0644`, then reads it back and asserts the content, length, and
mode all match before exiting successfully.

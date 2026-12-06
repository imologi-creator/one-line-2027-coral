// One Line, 2027
// Writes a single bold prediction about Bitcoin, gold or AI in 2027
// (at most 200 characters) to /output/entry.txt for the make.fun judge.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2027, Bitcoin's biggest holder won't be a person, a fund, or a country — it'll be an AI that never sleeps, never sells, and never explains itself.";

// The bounty requires a single line of at most 200 characters.
if (line.includes("\n") || line.length > 200) {
  throw new Error(
    `entry line must be a single line of at most 200 characters (got ${line.length})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);

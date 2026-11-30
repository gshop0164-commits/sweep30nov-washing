import { mkdirSync, writeFileSync } from "node:fs";

// The funniest thing my washing machine would say.
// First person, smug about the sock count, with a bite: the machine is not
// broken, it is running a long con and charging rent for it.
const LINE =
  "I've eaten one sock from every load since 2019. I'm not broken — I'm collecting rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
console.log(LINE);

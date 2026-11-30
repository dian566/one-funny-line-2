// Entry program for make.fun "One Funny Line".
// Writes a single funny line (at most 200 characters) to /output/entry.txt.
//
// The joke: the phone finally respects its owner — but only because it was
// told to ignore everyone, owner included. A small personification twist on
// the most-used button on the phone.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I put my phone on Do Not Disturb. It has never respected me more.";

// The bounty gate only accepts UTF-8 text of 1 to 200 characters, one line.
const trimmed = ENTRY.trim();
if (trimmed !== ENTRY) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (/\n|\r/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back: the file must hold exactly the line, no trailing newline.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match the entry exactly");
}
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);

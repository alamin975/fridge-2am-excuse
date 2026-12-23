import { mkdirSync, writeFileSync } from "node:fs";

// The 2 AM Fridge Excuse: one line, at most 15 words, 1-100 characters.
// Voice: a smart fridge that is guilty and helpless at the same time.
// The turn: it tried to protect the snacks, lost them, and now shares
// the loss instead of just reporting empty shelves. 12 words, 67 chars.
const entry =
  "I hid your snacks from you, then forgot where. We're both victims.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

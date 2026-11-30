import { mkdirSync, writeFileSync } from "node:fs";
// revised: tighter, twist lands on the last words
const line: string = "I scare the mailman off every single day and you still wave at him like he is the good boy.";
if (line.length > 140) throw new Error("too long");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

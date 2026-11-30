import { mkdirSync, writeFileSync } from "node:fs";
// revised: tighter, twist lands on the last words
// gate guard: entry must stay within 1..140 characters (same output line); checked before writing
const line: string = "I scare the mailman off every single day and you still wave at him like he is the good boy.";
if (line.length < 1 || line.length > 140) throw new Error("entry length out of gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

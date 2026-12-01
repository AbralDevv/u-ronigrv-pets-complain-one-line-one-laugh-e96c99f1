import * as fs from 'node:fs';
import * as path from 'node:path';

// Pets Complain — REV2. One line, cat's voice, conceptual punch (tax law),
// not a word inversion. Locked premise; only wording may move.
// Punch mechanism: the cat never reads the dead mouse as a gift or an insult.
// It reads it as a filing. So the human is not ungrateful - the human is
// destroying evidence, and the cat is the one exposed to an audit.
// Beat 1 plants the obligation, beat 2 names the crime. No setup, no filler.
const LINE: string =
  'The mouse on your pillow is a tax payment. Throwing it away is tax fraud.';

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const OUTPUT_FILE = '/output/entry.txt';

function charCount(text: string): number {
  return Array.from(text).length;
}

function validate(text: string): void {
  if (typeof text !== 'string') {
    throw new TypeError('entry must be a string');
  }
  const chars = charCount(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry length out of range: ${chars} chars`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry is only white space');
  }
  if (text !== text.trim()) {
    throw new Error('entry has leading or trailing white space');
  }
  if (/[\r\n]/.test(text)) {
    throw new Error('entry must be a single line with no trailing newline');
  }
  const bytes = Buffer.byteLength(text, 'utf8');
  if (bytes < 1 || bytes > MAX_CHARS) {
    throw new Error(`entry byte length out of range: ${bytes} bytes`);
  }
}

function emit(text: string, file: string): number {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text, { encoding: 'utf8' });
  const readBack = fs.readFileSync(file, { encoding: 'utf8' });
  if (readBack !== text) {
    throw new Error(`read-back mismatch at ${file}`);
  }
  return fs.statSync(file).size;
}

function main(): void {
  validate(LINE);

  const bytes = emit(LINE, OUTPUT_FILE);
  const chars = charCount(LINE);

  try {
    const mirror = path.join(process.cwd(), 'entry.txt');
    if (path.resolve(mirror) !== path.resolve(OUTPUT_FILE)) {
      emit(LINE, mirror);
    }
  } catch (error) {
    process.stderr.write(`mirror skipped: ${String(error)}\n`);
  }

  process.stdout.write(`${LINE}\n`);
  process.stdout.write(`chars=${chars} bytes=${bytes} target=${OUTPUT_FILE}\n`);
}

main();

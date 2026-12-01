import * as fs from 'node:fs';
import * as path from 'node:path';

const LINE: string =
  'You hid my pill in cheese, so I ate the cheese and filed the pill under the couch.';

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
    throw new Error('entry must be a single line');
  }
  const bytes = Buffer.byteLength(text, 'utf8');
  if (bytes < 1 || bytes > 140) {
    throw new Error(`entry byte length out of range: ${bytes}`);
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

  process.stdout.write(LINE + '\n');
  process.stdout.write(`chars=${chars} bytes=${bytes} target=${OUTPUT_FILE}\n`);
}

main();

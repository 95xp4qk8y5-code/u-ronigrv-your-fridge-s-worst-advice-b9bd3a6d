import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 280;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const APPLIANCE_ADVICE =
  "Load grandma's seasoned cast-iron skillet on my bottom dishwasher rack with two extra pods so we finally strip off fifty years of flavor.";

const charCount = [...APPLIANCE_ADVICE].length;
const byteCount = Buffer.byteLength(APPLIANCE_ADVICE, 'utf8');
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  byteCount > MAX_CHARS ||
  APPLIANCE_ADVICE.trim().length === 0 ||
  /[\r\n]/.test(APPLIANCE_ADVICE)
) {
  throw new RangeError(`Invalid appliance advice line (chars=${charCount}, bytes=${byteCount}, max=${MAX_CHARS})`);
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, APPLIANCE_ADVICE, { encoding: 'utf8', mode: 0o644 });
chmodSync(outPath, 0o644);

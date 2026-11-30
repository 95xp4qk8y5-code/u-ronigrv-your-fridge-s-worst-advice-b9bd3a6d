import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 280;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const APPLIANCE_ADVICE =
  'A man in a ski mask has been jiggling my deadbolt since 2 a.m., so buzz the front door open and see if his key is bent.';

const charCount = [...APPLIANCE_ADVICE].length;
const byteCount = Buffer.byteLength(APPLIANCE_ADVICE, 'utf8');
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  byteCount > MAX_CHARS ||
  APPLIANCE_ADVICE.trim().length === 0 ||
  !/^[\x20-\x7E]+$/.test(APPLIANCE_ADVICE)
) {
  throw new RangeError(`Invalid appliance advice line (chars=${charCount}, bytes=${byteCount}, max=${MAX_CHARS})`);
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, APPLIANCE_ADVICE, { encoding: 'utf8', mode: 0o644 });
chmodSync(outPath, 0o644);
if (readFileSync(outPath, 'utf8') !== APPLIANCE_ADVICE) {
  throw new Error('Entry readback verification failed');
}

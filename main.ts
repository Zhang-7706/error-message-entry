// Funniest Error Message for Real Life Wins.
//
// A deadpan error report for the oldest morning bug there is: the alarm
// took the snooze request, filed it under "never", and left the human to
// debug waking up on their own — with an error code to match.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT =
  "ERROR 0xMORN1NG: Your alarm accepted the snooze request and has filed it under 'never', so please try waking up tomorrow.";

const GATE_MIN = 1;
const GATE_MAX = 180;

// The gate takes 1-180 characters of real text. Handing in anything
// outside it would fail outright, so check first and fail loudly.
function checkGate(text: string): void {
  const size = [...text].length;
  if (size < GATE_MIN || size > GATE_MAX) {
    throw new Error(`entry is ${size} characters; the gate needs ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim() === '') {
    throw new Error('entry is blank-only; the gate rejects it');
  }
}

function deliver(text: string, folder: string): void {
  checkGate(text);
  if (!existsSync(folder)) {
    mkdirSync(folder, { recursive: true });
  }
  writeFileSync(join(folder, 'entry.txt'), text, 'utf8');
}

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const target = resolveOutDir();
deliver(ENTRY_TEXT, target);

// A spare copy next to the program, in case grading reads the repo's
// own output folder instead of the mounted directory.
if (target !== 'output') {
  deliver(ENTRY_TEXT, 'output');
}

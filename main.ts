// Compact ASCII spaces and tabs within each line, preserving all other bytes.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = readdirSync(inputDir).find((name) => name.endsWith('.in'));

if (inputName !== undefined) {
  const input = readFileSync(inputDir + '/' + inputName);
  let read = 0;
  let write = 0;
  let state = 0; // 0: line start, 1: content, 2: pending blank

  for (; read < input.length; read++) {
    const byte = input[read];

    if (byte > 0x20) {
      if (state === 2) input[write++] = 0x20;
      input[write++] = byte;
      state = 1;
    } else if (byte === 0x0a) {
      input[write++] = byte;
      state = 0;
    } else if (byte === 0x20 || byte === 0x09) {
      if (state === 1) state = 2;
    } else {
      if (state === 2) input[write++] = 0x20;
      input[write++] = byte;
      state = 1;
    }
  }

  writeFileSync(outputDir + '/' + inputName.slice(0, -3) + '.out', input.subarray(0, write));
}

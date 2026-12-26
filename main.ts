// JSONL object filter: keep lines that are exactly one JSON object (RFC 8259),
// byte for byte, in input order, each followed by a single LF.
// Lines end at LF (0x0A) only; a CR is a byte of its line.
// Reads the only file in /input (<id>.in), writes /output/<id>.out.
const fs = require('fs');
const path = require('path');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const name = fs
  .readdirSync(inputDir, { withFileTypes: true })
  .find((d) => d.isFile() && d.name.endsWith('.in')).name;
const id = name.slice(0, -3);
const data = fs.readFileSync(path.join(inputDir, name));

const LF = Buffer.from([10]);
const parts = [];
let total = 0;
let start = 0;
const len = data.length;

while (start < len) {
  let end = data.indexOf(10, start);
  if (end === -1) end = len;

  // Fast pre-check: first non-JSON-whitespace byte must be '{' and the last
  // must be '}'. JSON whitespace is space, tab, CR (LF is the line split).
  let i = start;
  while (i < end && (data[i] === 32 || data[i] === 9 || data[i] === 13)) i++;
  if (i < end && data[i] === 123) {
    let j = end - 1;
    while (data[j] === 32 || data[j] === 9 || data[j] === 13) j--;
    if (data[j] === 125) {
      try {
        // JSON.parse accepts exactly the RFC 8259 grammar; a value whose
        // first token is '{' can only parse to an object.
        const value = JSON.parse(data.toString('utf8', start, end));
        if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
          parts.push(data.subarray(start, end), LF);
          total += end - start + 1;
        }
      } catch {
        // Malformed JSON: drop the line.
      }
    }
  }

  if (end === len) break;
  start = end + 1;
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, id + '.out'), Buffer.concat(parts, total));

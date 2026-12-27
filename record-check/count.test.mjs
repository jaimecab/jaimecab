import test from 'node:test';
import assert from 'node:assert/strict';
import { countRecords } from './count.mjs';

const rows = ['A,12.00', 'B,35.00', 'C,10.00'];
for (const [label, input, expected] of [
  ['LF with final newline', rows.join('\n') + '\n', 3],
  ['LF without final newline', rows.join('\n'), 3],
  ['one row, no final newline', rows[0], 1],
  ['CRLF with final newline', rows.join('\r\n') + '\r\n', 3],
  ['CRLF without final newline', rows.join('\r\n'), 3],
  ['empty input', '', 0],
  ['skip blank lines', 'A,12.00\n\n   \nC,10.00\n', 2],
]) {
  test(label, () => assert.equal(countRecords(input), expected));
}

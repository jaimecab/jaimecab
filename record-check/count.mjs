// Each non-empty record has one ID and one amount, with no header or quoting.
// The line ending is optional for the final record.
export function countRecords(input) {
  return input.split(/\r?\n/).filter(line => line.trim() !== '').length;
}

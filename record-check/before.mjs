export function countRecords(input) {
  return input.split(/\r?\n/).slice(0, -1).filter(line => line.trim() !== '').length;
}

export function part1(input) {
  return input
    .split("\n")
    .filter(x => (x.match(/[aeiou]/g) || []).length >= 3) // three vowels
    .filter(x => x.match(/([a-z])\1/)) // a letter twice in a row
    .filter(x => !x.match(/ab|cd|pq|xy/)).length;
}

export function part2(input) {
  return input
    .split("\n")
    .filter(x => x.match(/([a-z][a-z]).*\1/)) // a pair that appears twice
    .filter(x => x.match(/([a-z]).\1/)).length; // a repeat with one between
}

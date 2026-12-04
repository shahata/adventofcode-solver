// True if repeating a sequence of this length can print the barcode: all the
// known colors that land on the same position of the sequence must agree.
function canRepeat(chunks, length) {
  for (let j = 0; j < length; j++) {
    let colors = chunks.map(chunk => chunk[j]).filter(c => c && c !== "?");
    if (colors.some(c => c !== colors[0])) return false;
  }
  return true;
}

export function part1(input) {
  let lines = input.split("\n");
  let result = 0;
  for (let line of lines) {
    for (let length = 1; length <= line.length; length++) {
      // cut the barcode into pieces of this length (the last may be shorter)
      let chunks = line.match(new RegExp(`.{1,${length}}`, "g"));
      if (canRepeat(chunks, length)) {
        result += length;
        break;
      }
    }
  }
  return result;
}

export function part2(input) {
  return part1(input.split("\n").join(""));
}

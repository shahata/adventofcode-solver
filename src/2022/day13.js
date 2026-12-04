// compares two lists like a sort callback: negative when a comes before b
// (the right order), positive when a comes after b, zero when they are equal
function compare(a, b) {
  for (let i = 0; i < a.length && i < b.length; i++) {
    if (Number.isInteger(a[i]) && Number.isInteger(b[i])) {
      if (a[i] !== b[i]) return a[i] - b[i];
    } else {
      let result = compare(
        Number.isInteger(a[i]) ? [a[i]] : a[i],
        Number.isInteger(b[i]) ? [b[i]] : b[i],
      );
      if (result !== 0) return result;
    }
  }
  return a.length - b.length;
}

export function part1(input) {
  return input
    .split("\n\n")
    .map(pair => pair.split("\n").map(x => JSON.parse(x)))
    .map(([a, b], i) => (compare(a, b) < 0 ? i + 1 : 0))
    .reduce((a, b) => a + b);
}

export function part2(input) {
  let dividers = [[[2]], [[6]]];
  let packets = input
    .replaceAll("\n\n", "\n")
    .split("\n")
    .map(x => JSON.parse(x))
    .concat(dividers)
    .sort(compare);
  return dividers.map(x => packets.indexOf(x) + 1).reduce((a, b) => a * b);
}

function parse(input) {
  return input.split("\n").map(line => {
    // sorting the segments of each digit lets us compare digits as strings
    let [patterns, output] = line
      .split(" | ")
      .map(digits => digits.split(" ").map(d => d.split("").sort().join("")));
    return { patterns, output };
  });
}

// 1, 4, 7 and 8 are known by their unique number of segments, the rest are
// told apart by how many segments they share with digits we already know
function decode({ patterns, output }) {
  let len = n => d => d.length === n;
  let shares = (known, n) => d =>
    [...known].filter(c => d.includes(c)).length === n;
  let d1 = patterns.find(len(2));
  let d4 = patterns.find(len(4));
  let d7 = patterns.find(len(3));
  let d8 = patterns.find(len(7));
  let d6 = patterns.filter(len(6)).find(shares(d1, 1));
  let d9 = patterns.filter(len(6)).find(shares(d4, 4));
  let d5 = patterns.filter(len(5)).find(shares(d6, 5));
  let d2 = patterns.filter(len(5)).find(shares(d9, 4));
  let d0 = patterns.filter(len(6)).find(d => d !== d6 && d !== d9);
  let d3 = patterns.filter(len(5)).find(d => d !== d2 && d !== d5);
  let digits = [d0, d1, d2, d3, d4, d5, d6, d7, d8, d9];
  return Number(output.map(d => digits.indexOf(d)).join(""));
}

export function part1(input) {
  let outputs = parse(input).flatMap(line => line.output);
  // 1, 4, 7 and 8 are the only digits that don't have 5 or 6 segments
  return outputs.filter(d => d.length !== 5 && d.length !== 6).length;
}

export function part2(input) {
  return parse(input).reduce((sum, line) => sum + decode(line), 0);
}

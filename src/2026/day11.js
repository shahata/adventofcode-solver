export function part1(input, acc = 2026) {
  input.split("\n").forEach(line => {
    let words = line.split(" ");
    if (words[7] === "<" && acc >= parseInt(words[8])) return;
    if (words[7] === ">" && acc <= parseInt(words[8])) return;
    if (words[3] === "+") acc = acc + parseInt(words[4]);
    if (words[3] === "-") acc = parseInt(words[2]) - acc;
  });
  return acc;
}

// the part that two ranges have in common (empty if min > max)
function intersect(a, b) {
  return [Math.max(a[0], b[0]), Math.min(a[1], b[1])];
}

// drop the empty ranges and join ranges that touch each other, otherwise the
// number of ranges keeps doubling
function merge(ranges) {
  let result = [];
  ranges = ranges.filter(([min, max]) => min <= max);
  ranges.sort((a, b) => a[0] - b[0]);
  for (let [min, max] of ranges) {
    let last = result.at(-1);
    if (last && min <= last[1] + 1) last[1] = Math.max(last[1], max);
    else result.push([min, max]);
  }
  return result;
}

// Going backwards from 2026, like running the program in reverse. There are
// far too many matching values to keep each of them, so the targets are kept
// as ranges of values (both ends included).
export function part2(input) {
  let targets = [[2026, 2026]];
  input
    .split("\n")
    .reverse()
    .forEach(line => {
      let words = line.split(" ");
      let next = [];
      // the values for which the instruction runs, and for which it is skipped
      let runs = [-Infinity, Infinity];
      let skips = [Infinity, -Infinity];
      let compare = parseInt(words[8]);
      if (words[7] === "<") {
        runs = [-Infinity, compare - 1];
        skips = [compare, Infinity];
      }
      if (words[7] === ">") {
        runs = [compare + 1, Infinity];
        skips = [-Infinity, compare];
      }
      targets.forEach(([min, max]) => {
        let before;
        if (words[3] === "+") {
          before = [min - parseInt(words[4]), max - parseInt(words[4])];
        }
        if (words[3] === "-") {
          before = [parseInt(words[2]) - max, parseInt(words[2]) - min];
        }
        next.push(intersect(before, runs), intersect([min, max], skips));
      });
      targets = merge(next);
    });
  return targets.reduce((sum, [min, max]) => sum + max - min + 1, 0);
}

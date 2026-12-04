// repeatedly removes adjacent matching pairs, which leaves only the
// unmatched characters: opening ones followed by a wrong closing one in
// a corrupted line, only opening ones in an incomplete line
function clean(line) {
  for (let len = 0; line.length !== len;) {
    len = line.length;
    line = line.replaceAll(/\(\)|\[\]|\{\}|<>/g, "");
  }
  return line;
}

function corruptedScore(cleaned) {
  let points = { ")": 3, "]": 57, "}": 1197, ">": 25137 };
  return points[cleaned.split("").find(c => ")]}>".includes(c))] || 0;
}

// the unclosed chunks are closed in reverse order of their opening
function incompleteScore(cleaned) {
  let points = { "(": 1, "[": 2, "{": 3, "<": 4 };
  let chars = cleaned.split("").reverse();
  return chars.reduce((total, c) => total * 5 + points[c], 0);
}

export function part1(input) {
  let lines = input.split("\n").map(clean);
  return lines.reduce((sum, line) => sum + corruptedScore(line), 0);
}

export function part2(input) {
  let lines = input.split("\n").map(clean);
  let incomplete = lines.filter(line => corruptedScore(line) === 0);
  let scores = incomplete.map(incompleteScore).sort((a, b) => a - b);
  return scores[Math.floor(scores.length / 2)];
}

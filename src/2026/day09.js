// the directions each shape connects to: 0 = up, 1 = down, 2 = left, 3 = right
const shapes = {
  "|": [0, 1],
  "J": [0, 2],
  "L": [0, 3],
  "7": [1, 2],
  "F": [1, 3],
  "-": [2, 3],
};
const steps = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];
const opposite = [1, 0, 3, 2];

// Follow the trace that leaves the cell in the given direction. If it comes
// back to the cell, return the length of that loop (the cell included).
function loopLength(input, i, j, direction) {
  let [y, x] = [i + steps[direction][0], j + steps[direction][1]];
  let from = opposite[direction];
  let length = 1;
  while (input[y]?.[x] in shapes) {
    let out = shapes[input[y][x]].find(d => d !== from);
    y += steps[out][0];
    x += steps[out][1];
    from = opposite[out];
    length++;
  }
  return y === i && x === j ? length : 0;
}

// The shapes a damaged cell can have. When `total` (the number of traces on
// the board) is given, a shape that closes a loop which misses some of the
// traces is not an option, since all traces must form a single loop.
function options(input, i, j, total) {
  let neighbors = [
    input[i - 1]?.[j],
    input[i + 1]?.[j],
    input[i]?.[j - 1],
    input[i]?.[j + 1],
  ];
  let allowed = [
    [".", "F", "7", "|"],
    [".", "L", "J", "|"],
    [".", "F", "L", "-"],
    [".", "J", "7", "-"],
  ];
  // a neighbor can connect to us if it is damaged or a trace pointing at us,
  // and it must connect to us if it is a trace pointing at us
  let can = neighbors.map((n, idx) => allowed[idx].includes(n));
  let must = neighbors.map((n, idx) => allowed[idx].slice(1).includes(n));
  return Object.keys(shapes).filter(shape => {
    let [first, second] = shapes[shape];
    if (!can[first] || !can[second]) return false;
    if (must.some((m, idx) => m && idx !== first && idx !== second)) {
      return false;
    }
    if (total && must[first] && must[second]) {
      let length = loopLength(input, i, j, first);
      if (length !== 0 && length !== total) return false;
    }
    return true;
  });
}

// Fill every damaged cell that has a single option. Returns how many cells
// were filled, or -1 if some damaged cell has no options at all.
function fill(input, total) {
  let added = 0;
  for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input[i].length; j++) {
      if (input[i][j] !== ".") continue;
      let opts = options(input, i, j, total);
      if (opts.length === 0) return -1;
      if (opts.length === 1) {
        added++;
        input[i][j] = opts[0];
      }
    }
  }
  return added;
}

function fill2(input, total) {
  let added = fill(input, total);
  while (added > 0) added = fill(input, total);
  if (added === -1) return -1; // dead end

  let i = input.findIndex(row => row.includes("."));
  if (i === -1) return calc(input);
  let j = input[i].findIndex(cell => cell === ".");
  let opts = options(input, i, j, total);
  for (let opt of opts) {
    let inputCopy = input.map(row => row.slice());
    inputCopy[i][j] = opt;
    let result = fill2(inputCopy, total);
    if (result !== -1) return result;
  }
  return -1;
}

function calc(input) {
  let result = 0;
  let cost = {
    "|": 2,
    "-": 3,
    "F": 5,
    "7": 7,
    "L": 11,
    "J": 13,
  };
  for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input[i].length; j++) {
      result += (cost[input[i][j]] || 0) * (1 + i + j * 1000);
    }
    input[i] = input[i].join("");
  }
  return result;
}
export function part1(input) {
  input = input.split("\n").map(line => line.split(""));
  while (fill(input) > 0);
  return calc(input);
}

export function part2(input) {
  input = input.split("\n").map(line => line.split(""));
  let total = input.flat().filter(cell => cell !== "#").length;
  return fill2(input, total);
}

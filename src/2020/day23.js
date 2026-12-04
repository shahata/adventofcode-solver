function play(cups, moves) {
  let nextDestination = n => ((n - 2 + cups.length) % cups.length) + 1;
  let next = linkList(cups);
  let current = cups[0];
  for (let i = 0; i < moves; i++) {
    let take = next[current];
    let takeValues = [take, next[take], next[next[take]]];
    next[current] = next[takeValues[2]];
    let destination = nextDestination(current);
    while (takeValues.includes(destination)) {
      destination = nextDestination(destination);
    }
    next[takeValues[2]] = next[destination];
    next[destination] = take;
    current = next[current];
  }
  return next;
}

// the circle is kept as a linked list inside an array: next[label] is the
// label of the cup that is clockwise of the cup with that label (the labels
// are 1 to the number of cups), so finding a cup by its label is immediate
// and moving the three cups only changes three links
function linkList(cups) {
  let next = new Uint32Array(cups.length + 1);
  cups.forEach((cup, i) => (next[cup] = cups[(i + 1) % cups.length]));
  return next;
}

function print(next) {
  let result = "";
  let current = 1;
  do {
    result += current;
    current = next[current];
  } while (current !== 1);
  return result;
}

export function part1(input, moves = 100) {
  let cups = input.split("").map(Number);
  let next = play(cups, moves);
  return print(next).slice(1);
}

export function part2(input) {
  let cups = input.split("").map(Number);
  let arr = new Array(1000000)
    .fill(0)
    .map((x, i) => i + 1)
    .slice(cups.length);

  let next = play(cups.concat(arr), 10000000);
  return next[1] * next[next[1]];
}

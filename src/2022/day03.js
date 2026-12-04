function toPriority(c) {
  let isLower = c.toLowerCase() === c;
  if (isLower) return c.charCodeAt(0) - "a".charCodeAt(0) + 1;
  else return c.charCodeAt(0) - "A".charCodeAt(0) + 27;
}

function parse(input) {
  return input.split("\n").map(x => x.split("").map(toPriority));
}

export function part1(input) {
  let sacks = parse(input);
  let shared = sacks.map(sack => {
    let a = sack.slice(0, sack.length / 2);
    let b = sack.slice(sack.length / 2);
    return a.find(x => b.includes(x));
  });
  return shared.reduce((a, b) => a + b);
}

export function part2(input) {
  let sacks = parse(input);
  let sum = 0;
  for (let i = 0; i < sacks.length; i += 3) {
    let [a, b, c] = sacks.slice(i, i + 3);
    sum += a.find(x => b.includes(x) && c.includes(x));
  }
  return sum;
}

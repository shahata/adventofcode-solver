function parse(input) {
  return input.split("\n").map(pair =>
    pair.split(",").map(range => {
      let [from, to] = range.split("-").map(x => +x);
      return { from, to };
    }),
  );
}

function contains(a, b) {
  return a.from <= b.from && b.to <= a.to;
}

function overlaps(a, b) {
  return a.from <= b.to && b.from <= a.to;
}

export function part1(input) {
  let pairs = parse(input);
  return pairs.filter(([a, b]) => contains(a, b) || contains(b, a)).length;
}

export function part2(input) {
  let pairs = parse(input);
  return pairs.filter(([a, b]) => overlaps(a, b)).length;
}

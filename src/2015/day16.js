// the MFCSAM reading of the gift, given in the puzzle text
const expect1 = {
  children: 3,
  cats: 7,
  samoyeds: 2,
  pomeranians: 3,
  akitas: 0,
  vizslas: 0,
  goldfish: 5,
  trees: 3,
  cars: 2,
  perfumes: 1,
};

// in part 2 some readings are a lower/upper bound rather than exact
const expect2 = {
  ...expect1,
  cats: x => x > expect1.cats,
  trees: x => x > expect1.trees,
  pomeranians: x => x < expect1.pomeranians,
  goldfish: x => x < expect1.goldfish,
};

function parseMap(s, p1, p2) {
  return s
    .split(p1)
    .map(x => x.split(p2))
    .reduce((obj, pair) => ({ ...obj, [pair[0]]: +pair[1] }), {});
}

// only the things we remember about a Sue are compared, the rest is unknown
function matches(things, expect) {
  return Object.keys(things).every(key => {
    return typeof expect[key] === "function"
      ? expect[key](things[key])
      : expect[key] === things[key];
  });
}

function parse(input) {
  return input
    .split("\n")
    .map(x => x.match(/^Sue ([^:]*): (.*)/))
    .map(([, id, s]) => ({ id: +id, things: parseMap(s, ", ", ": ") }));
}

export function part1(input) {
  return parse(input).find(x => matches(x.things, expect1)).id;
}

export function part2(input) {
  return parse(input).find(x => matches(x.things, expect2)).id;
}

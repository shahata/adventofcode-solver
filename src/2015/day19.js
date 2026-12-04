// the machine replaces without regard for the surrounding characters
function calcNeighbors({ molecule, replacements }) {
  let results = new Set();
  replacements.forEach(pair => {
    let regexp = new RegExp(pair.from, "g");
    while (regexp.exec(molecule)) {
      let a = molecule.slice(0, regexp.lastIndex - pair.from.length);
      let b = molecule.slice(regexp.lastIndex);
      results.add(a + pair.to + b);
    }
  });
  return results;
}

// every element is a capital letter, optionally followed by a lowercase one
function countElements(molecule) {
  return molecule.match(/[A-Z][a-z]*/g).length;
}

// Searching for the shortest fabrication is not feasible, but there is no need
// to, since the replacements in the input come in just three shapes:
//   X => X X                (adds one element)
//   X => X Rn X Ar          (adds one element, plus Rn and Ar)
//   X => X Rn X Y X Ar      (same, plus Y and one more element for every Y)
// Rn, Ar and Y are never replaced, so after discounting them (and the element
// that came with each Y) every step adds exactly one element, except for the
// first step, which turns "e" into as many elements as "e" maps to.
function calcDistance({ molecule, replacements }) {
  let elements = countElements(molecule);
  let wrappers = (molecule.match(/(Rn|Ar)/g) || []).length;
  let separators = (molecule.match(/Y/g) || []).length;
  let first = countElements(replacements.find(x => x.from === "e").to);
  return elements - wrappers - separators * 2 - (first - 1);
}

function parse(input) {
  let [replacements, molecule] = input.split("\n\n");
  replacements = replacements
    .split("\n")
    .map(x => x.match(/^(\w+) => (\w+)$/))
    .map(([, from, to]) => ({ from, to }));
  return { molecule, replacements };
}

export function part1(input) {
  return calcNeighbors(parse(input)).size;
}

export function part2(input) {
  return calcDistance(parse(input));
}

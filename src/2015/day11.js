const abc = "abcdefghijklmnopqrstuvwxyz";
const straights = abc
  .split("")
  .map((x, i) => abc.slice(i, i + 3))
  .filter(x => x.length === 3);

function ok(s) {
  return (
    s.match(/^[a-z]*$/) &&
    s.match(/^[^iol]*$/) &&
    s.match(/(.)\1.*(.)\2/) &&
    straights.some(straight => s.includes(straight))
  );
}

function next(password) {
  let s = parseInt(password, 36);
  do {
    s++;
  } while (!ok(s.toString(36)));
  return s.toString(36);
}

export function part1(input) {
  return next(input);
}

export function part2(input) {
  return next(next(input));
}

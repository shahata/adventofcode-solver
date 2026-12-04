const abc = "abcdefghijklmnopqrstuvwxyz";
const straights = abc
  .split("")
  .map((x, i) => abc.slice(i, i + 3))
  .filter(x => x.length === 3);

function ok(s) {
  return (
    !s.match(/[iol]/) &&
    s.match(/(.)\1.*(.)\2/) &&
    straights.some(straight => s.includes(straight))
  );
}

function nextLetter(letter) {
  return abc[abc.indexOf(letter) + 1];
}

// just like counting with numbers: increase the rightmost letter,
// a letter that was z wraps around to a and carries to the left
function increment(password) {
  let letters = password.split("");
  let i = letters.length - 1;
  while (i >= 0 && letters[i] === "z") letters[i--] = "a";
  if (i >= 0) letters[i] = nextLetter(letters[i]);
  return letters.join("");
}

// all passwords with the same forbidden letter in the same place are invalid,
// so jump straight to the first password after them (ghizzzzz -> ghjaaaaa)
function skipForbidden(password) {
  let i = password.search(/[iol]/);
  if (i === -1) return password;
  let rest = "a".repeat(password.length - i - 1);
  return password.slice(0, i) + nextLetter(password[i]) + rest;
}

function next(password) {
  do {
    password = skipForbidden(increment(password));
  } while (!ok(password));
  return password;
}

export function part1(input) {
  return next(input);
}

export function part2(input) {
  return next(next(input));
}

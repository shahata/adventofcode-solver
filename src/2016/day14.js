import md5 from "../utils/md5.js";

function findRepeatingCharacters(str, num) {
  return (str.match(new RegExp(`(.)\\1{${num - 1}}`, "g")) || []).map(
    x => x[0],
  );
}

// Every hash is calculated only once: when hash number i is calculated we
// decide whether hash number i - 1000 is a key, since by then we know all the
// indexes in which each character appeared five times in a row
function generateKeys(salt, hashFn) {
  let keys = [],
    window = [],
    quintuplets = {};
  for (let i = 0; keys.length < 64; i++) {
    let hash = hashFn(`${salt}${i}`);
    findRepeatingCharacters(hash, 5).forEach(
      x => (quintuplets[x] = (quintuplets[x] || []).concat([i])),
    );
    if (i >= 1000) {
      let triplet = findRepeatingCharacters(window.shift(), 3).shift();
      let index =
        triplet !== undefined &&
        quintuplets[triplet] &&
        quintuplets[triplet].find(x => x > i - 1000);
      if (index) {
        keys.push(i - 1000);
      }
    }
    window.push(hash);
  }
  return keys;
}

export function part1(input) {
  return generateKeys(input, x => md5(x)).pop();
}

export function part2(input) {
  return generateKeys(input, x => md5(x, 2017)).pop();
}

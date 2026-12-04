const regexp =
  /^(swap position|swap letter|rotate based|rotate|reverse positions|move position) ([^\s]+)\s.*\s([^\s]+)$/;
// The operations are done with regular expressions:
// - swapping and reversing use ^(.{a})(.)(.{b-a-1})(.)(.*)$ which splits the
//   string to the first a letters, the letter at position a, the letters in
//   between, the letter at position b and the rest
// - rotating splits the string in two and swaps the halves
const ops = {
  "swap position": (a, b) => str => {
    [a, b] = [+a, +b].sort((a, b) => a - b);
    let arr = str
      .match(new RegExp(`^(.{${a}})(.)(.{${b - a - 1}})(.)(.*)$`))
      .slice(1);
    return [arr[0], arr[3], arr[2], arr[1], arr[4]].join("");
  },
  "swap letter": (a, b) => str => {
    [a, b] = [str.indexOf(a), str.indexOf(b)].sort((a, b) => a - b);
    let arr = str
      .match(new RegExp(`^(.{${a}})(.)(.{${b - a - 1}})(.)(.*)$`))
      .slice(1);
    return [arr[0], arr[3], arr[2], arr[1], arr[4]].join("");
  },
  "rotate based": (a, b) => str => {
    b = (str.indexOf(b) + 1 + (str.indexOf(b) >= 4 ? 1 : 0)) % str.length;
    return str
      .match(new RegExp(`^(.*)(.{${b}})$`))
      .slice(1)
      .reverse()
      .join("");
  },
  // the number of steps depends on where the letter was before rotating, so
  // we try all the places it could have been in and look for one that fits
  "un rotate based": (a, b) => str => {
    return new Array(str.length)
      .fill()
      .map((x, i) => {
        let rotate = (i + 1 + (i >= 4 ? 1 : 0)) % str.length;
        return str
          .match(new RegExp(`^(.{${rotate}})(.*)$`))
          .slice(1)
          .reverse()
          .join("");
      })
      .filter((x, i) => x.indexOf(b) === i)
      .pop();
  },
  "rotate": (a, b) => str => {
    b = +b % str.length;
    let regexp = a === "left" ? `^(.{${b}})(.*)$` : `^(.*)(.{${b}})$`;
    return str.match(new RegExp(regexp)).slice(1).reverse().join("");
  },
  "reverse positions": (a, b) => str => {
    [a, b] = [+a, +b].sort((a, b) => a - b);
    let arr = str
      .match(new RegExp(`^(.{${a}})(.)(.{${b - a - 1}})(.)(.*)$`))
      .slice(1);
    return [arr[0], arr[3], ...arr[2].split("").reverse(), arr[1], arr[4]].join(
      "",
    );
  },
  "move position": (a, b) => str => {
    let arr = str.split("");
    let moved = arr.splice(+a, 1).pop();
    arr.splice(+b, 0, moved);
    return arr.join("");
  },
};

// "rotate left 3 steps" is turned into "rotate left steps 3", so that the
// parameters are always the word after the operation name and the last word
function parse(input, fn) {
  return input
    .split("\n")
    .map(x =>
      fn(
        x
          .replace(/ (\d+) (steps?)$/, " $2 $1")
          .match(regexp)
          .slice(1),
      ),
    )
    .map(cmd => ops[cmd[0]](cmd[1], cmd[2]));
}

// swapping and reversing undo themselves when simply done again
function undo(x) {
  switch (x[0]) {
    case "rotate":
      return [x[0], x[1] === "left" ? "right" : "left", x[2]];
    case "move position":
      return [x[0], x[2], x[1]];
    case "rotate based":
      return ["un rotate based", x[1], x[2]];
    default:
      return x;
  }
}

export function part1(input, password = "abcdefgh") {
  return parse(input, x => x).reduce((x, f) => f(x), password);
}

export function part2(input, encoded = "fbgdceah") {
  return parse(input, undo)
    .reverse()
    .reduce((x, f) => f(x), encoded);
}

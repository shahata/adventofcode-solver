const abc = "abcdefghijklmnopqrstuvwxyz".split("");

// same type and opposite polarity, like "a" and "A"
function reacts(a, b) {
  return a !== b && a.toLowerCase() === b.toLowerCase();
}

// a single pass is enough: keep the units that survived so far in a stack,
// and whenever the next unit reacts with the top of the stack both vanish,
// which exposes the previous survivor to the units that follow
function react(polymer) {
  let stack = [];
  for (let unit of polymer) {
    if (stack.length > 0 && reacts(stack.at(-1), unit)) {
      stack.pop();
    } else {
      stack.push(unit);
    }
  }
  return stack;
}

export function part1(input) {
  return react(input).length;
}

export function part2(input) {
  let options = abc.map(x => new RegExp(x, "ig"));
  return Math.min(...options.map(x => part1(input.replace(x, ""))));
}

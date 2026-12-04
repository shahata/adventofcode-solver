import { powerSet } from "combinatorial-generators";

// Groups every subset of buttons (each pressed once) by the on/off pattern
// of lights it produces. Pressing a button twice changes nothing for the
// lights, so these subsets are all the options that matter.
function producePatterns(buttons, length) {
  let patterns = {};
  for (let pressed of powerSet(buttons)) {
    let lights = Array(length).fill(0);
    for (let button of pressed) for (let i of button) lights[i]++;
    let key = lights.map(x => x % 2).join("");
    patterns[key] = (patterns[key] || []).concat([pressed]);
  }
  return patterns;
}

function parse(input) {
  return input.split("\n").map(line => {
    let parts = line.replaceAll(/[[\](){}]/g, "").split(" ");
    let indicator = parts[0].replace(/./g, c => (c === "#" ? 1 : 0));
    let buttons = parts.slice(1, -1).map(x => x.split(",").map(Number));
    let jolts = parts.at(-1).split(",").map(Number);
    let patterns = producePatterns(buttons, indicator.length);
    return { indicator, buttons, jolts, patterns };
  });
}

// Any solution can be split into buttons pressed an odd number of times
// (press each of those once) and an even remainder. After the odd presses
// all counters still needed are even, so the remainder is twice a solution
// for half the counters, which is the same problem with smaller numbers.
function minimumPresses(target, patterns) {
  if (target.every(x => x === 0)) return 0;
  if (target.some(x => x < 0)) return Infinity;
  let totals = [];
  // the odd presses must produce exactly the odd/even pattern of the target
  let options = patterns[target.map(x => x % 2).join("")] || [];
  for (let pressed of options) {
    let remaining = target.slice(0);
    for (let button of pressed) for (let i of button) remaining[i]--;
    let half = remaining.map(x => x / 2);
    totals.push(pressed.length + 2 * minimumPresses(half, patterns));
  }
  return Math.min(...totals);
}

export function part1(input) {
  return parse(input).reduce((sum, { indicator, patterns }) => {
    return sum + Math.min(...patterns[indicator].map(x => x.length));
  }, 0);
}

export function part2(input) {
  return parse(input).reduce((sum, { jolts, patterns }) => {
    return sum + minimumPresses(jolts, patterns);
  }, 0);
}

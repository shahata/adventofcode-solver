import { lcm } from "../utils/divisors.js";

function parse(input) {
  let [steps, maps] = input.split("\n\n");
  maps = maps.split("\n").map(map => {
    let [, key, L, R] = map.match(/^(.+) = \((.+), (.+)\)$/);
    return [key, { L, R }];
  });
  return { steps, maps: Object.fromEntries(maps) };
}

function walk(key, steps, maps, dest = key => key === "ZZZ") {
  let count = 0;
  while (!dest(key)) {
    key = maps[key][steps[count % steps.length]];
    count++;
  }
  return count;
}

export function part1(input) {
  let { steps, maps } = parse(input);
  return walk("AAA", steps, maps);
}

// simulating all ghosts together takes forever, but the input is built so
// that each ghost runs in a cycle: it reaches a single Z node, and getting
// back to it takes exactly as many steps as it took to get there from the
// start. so a ghost is on a Z node on every multiple of its first arrival,
// and all are on Z nodes together on the least common multiple of those
export function part2(input) {
  let { steps, maps } = parse(input);
  let keys = Object.keys(maps).filter(key => key.endsWith("A"));
  return lcm(keys.map(key => walk(key, steps, maps, key => key.endsWith("Z"))));
}

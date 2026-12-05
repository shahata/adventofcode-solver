import { execute } from "./day09.js";

const WALL = 0;
const OXYGEN = 2;

// the movement commands, each with the command that undoes it
const moves = [
  { command: 1, back: 2, dx: 0, dy: -1 }, //north
  { command: 2, back: 1, dx: 0, dy: 1 }, //south
  { command: 3, back: 4, dx: -1, dy: 0 }, //west
  { command: 4, back: 3, dx: 1, dy: 0 }, //east
];

// returns a function that sends a movement command to the droid and returns
// the status code it replies with
function createDroid(input) {
  let command, status;
  let user = { input: () => command, output: x => (status = x), base: 0 };
  let memory = input.split(",").map(Number);
  let ip = 0;

  return nextCommand => {
    command = nextCommand;
    status = undefined;
    while (status === undefined) {
      ip = execute(memory, ip, user);
    }
    return status;
  };
}

// walk the droid through the whole area (depth first), trying every unknown
// neighbor of each location and stepping back after exploring what is behind it
function explore(droid, map, x, y) {
  for (let { command, back, dx, dy } of moves) {
    let key = `${x + dx},${y + dy}`;
    if (!map.has(key)) {
      let status = droid(command);
      map.set(key, status);
      if (status !== WALL) {
        explore(droid, map, x + dx, y + dy);
        droid(back);
      }
    }
  }
}

function createMap(input) {
  let map = new Map([["0,0", 1]]);
  explore(createDroid(input), map, 0, 0);
  let [oxygen] = map.entries().find(([, status]) => status === OXYGEN);
  return { map, oxygen };
}

// fewest steps from the source to every location that can be reached from it
function getDistances(map, src) {
  let distances = new Map([[src, 0]]);
  let queue = [src];
  for (let current of queue) {
    let [x, y] = current.split(",").map(Number);
    for (let { dx, dy } of moves) {
      let key = `${x + dx},${y + dy}`;
      if (map.get(key) !== WALL && !distances.has(key)) {
        distances.set(key, distances.get(current) + 1);
        queue.push(key);
      }
    }
  }
  return distances;
}

// the area is explored with the droid, unless it is already known (like in
// the examples)
export function part1(input, { map, oxygen } = createMap(input)) {
  return getDistances(map, "0,0").get(oxygen);
}

export function part2(input, { map, oxygen } = createMap(input)) {
  return Math.max(...getDistances(map, oxygen).values());
}

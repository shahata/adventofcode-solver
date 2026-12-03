import { PriorityQueue } from "@datastructures-js/priority-queue";

const price = { A: 1, B: 10, C: 100, D: 1000 };
const types = ["A", "B", "C", "D"];
const doors = [2, 4, 6, 8];
const HALL = 11;

// state is the 11 hallway spots followed by the rooms (top to bottom)
function neighbors(state, depth) {
  let result = [];
  let room = (r, i) => state[HALL + r * depth + i];
  let move = (from, to, steps) => {
    let next = state.split("");
    next[to] = state[from];
    next[from] = ".";
    result.push({ state: next.join(""), energy: steps * price[state[from]] });
  };
  let isClear = (from, to) => {
    for (let i = Math.min(from, to); i <= Math.max(from, to); i++) {
      if (i !== from && state[i] !== ".") return false;
    }
    return true;
  };
  for (let h = 0; h < HALL; h++) {
    //we want to bring it into the room
    if (state[h] === ".") continue;
    let r = types.indexOf(state[h]);
    if (!isClear(h, doors[r])) continue; //the path to the room is blocked
    let free = -1;
    while (free + 1 < depth && room(r, free + 1) === ".") free++; //search for the lowest free space in the room
    let rest = state.slice(HALL + r * depth + free + 1, HALL + (r + 1) * depth);
    if (free === -1 || rest.replaceAll(types[r], "") !== "") continue; //there's a wrong letter in the room
    move(h, HALL + r * depth + free, Math.abs(h - doors[r]) + free + 1);
  }
  for (let r = 0; r < 4; r++) {
    //we want to bring it out of the room
    let top = 0;
    while (top < depth && room(r, top) === ".") top++;
    let rest = state.slice(HALL + r * depth + top, HALL + (r + 1) * depth);
    if (rest.replaceAll(types[r], "") === "") continue; //everyone here is already in the right room
    for (let h = 0; h < HALL; h++) {
      if (doors.includes(h) || state[h] !== ".") continue; //don't stand in the doorway don't block up the hall
      if (!isClear(doors[r], h)) continue;
      move(HALL + r * depth + top, h, Math.abs(h - doors[r]) + top + 1);
    }
  }
  return result;
}

function solve(start, end, depth) {
  let visited = new Map([[start, 0]]);
  let queue = new PriorityQueue(
    (a, b) => a.energy - b.energy,
    [{ state: start, energy: 0 }],
  );
  while (queue.size() > 0) {
    let n = queue.dequeue();
    if (n.state === end) return n.energy;
    if (n.energy > visited.get(n.state)) continue;
    for (let neighbor of neighbors(n.state, depth)) {
      let energy = n.energy + neighbor.energy;
      if (energy < (visited.get(neighbor.state) ?? Infinity)) {
        visited.set(neighbor.state, energy);
        queue.enqueue({ state: neighbor.state, energy });
      }
    }
  }
}

function parse(lines) {
  let rows = lines.slice(2, -1).map(line => line.match(/[A-D]/g));
  let rooms = types.map((_, r) => rows.map(row => row[r]).join(""));
  return ".".repeat(HALL) + rooms.join("");
}

function run(lines) {
  let depth = lines.length - 3;
  let end = ".".repeat(HALL) + types.map(t => t.repeat(depth)).join("");
  return solve(parse(lines), end, depth);
}

export function part1(input) {
  return run(input.split("\n"));
}

export function part2(input) {
  let lines = input.split("\n");
  lines.splice(3, 0, "  #D#C#B#A#", "  #D#B#A#C#");
  return run(lines);
}

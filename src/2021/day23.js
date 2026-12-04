import { PriorityQueue } from "@datastructures-js/priority-queue";

const price = { A: 1, B: 10, C: 100, D: 1000 };
const types = ["A", "B", "C", "D"];
const doors = [2, 4, 6, 8];
const HALL = 11;

// state is the 11 hallway spots followed by the rooms (top to bottom)
//
// Returns the states we can get to in one move and the energy each one takes.
// The rules only allow moving from a room to the hallway or from the hallway
// into the destination room (going straight from room to room costs the same
// as stopping in the hallway on the way, so we do not need that as a move).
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
  // from the hallway into the destination room
  for (let h = 0; h < HALL; h++) {
    if (state[h] === ".") continue;
    let r = types.indexOf(state[h]);
    if (!isClear(h, doors[r])) continue; // the path to the room is blocked
    // search for the lowest free space in the room
    let free = -1;
    while (free + 1 < depth && room(r, free + 1) === ".") free++;
    let rest = state.slice(HALL + r * depth + free + 1, HALL + (r + 1) * depth);
    // the room is full or there's a wrong letter in the room
    if (free === -1 || rest.replaceAll(types[r], "") !== "") continue;
    move(h, HALL + r * depth + free, Math.abs(h - doors[r]) + free + 1);
  }
  // the top one of each room out to the hallway
  for (let r = 0; r < 4; r++) {
    let top = 0;
    while (top < depth && room(r, top) === ".") top++;
    let rest = state.slice(HALL + r * depth + top, HALL + (r + 1) * depth);
    // everyone here is already in the right room
    if (rest.replaceAll(types[r], "") === "") continue;
    for (let h = 0; h < HALL; h++) {
      // never stop right outside a room or on a taken spot
      if (doors.includes(h) || state[h] !== ".") continue;
      if (!isClear(doors[r], h)) continue;
      move(HALL + r * depth + top, h, Math.abs(h - doors[r]) + top + 1);
    }
  }
  return result;
}

// Dijkstra: always continue from the state that took the least energy so far
function solve(start, end, depth) {
  let visited = new Map([[start, 0]]);
  let queue = new PriorityQueue(
    (a, b) => a.energy - b.energy,
    [{ state: start, energy: 0 }],
  );
  while (queue.size() > 0) {
    let n = queue.dequeue();
    if (n.state === end) return n.energy;
    // a cheaper way to this state was found after this entry was queued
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

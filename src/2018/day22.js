import { PriorityQueue } from "@datastructures-js/priority-queue";

let cache = [];
const terrain = (point, depth) => erosion(point, depth) % 3;

function erosion({ x, y }, depth) {
  let geo;
  let row = (cache[y] ??= []);
  if (row[x] !== undefined) return row[x];
  else if (y === 0) geo = x * 16807;
  else if (x === 0) geo = y * 48271;
  else geo = erosion({ x: x - 1, y }, depth) * erosion({ x, y: y - 1 }, depth);
  row[x] = (geo + depth) % 20183;
  return row[x];
}

function parse(input) {
  let [depth, x, y] = input.match(/\d+/g).map(Number);
  return { depth, target: { x, y } };
}

export function part1(input) {
  let { depth, target } = parse(input);
  let risk = 0;
  // the geologic index of the target is 0, so its erosion level is just depth
  cache = [];
  (cache[target.y] = [])[target.x] = depth % 20183;
  for (let x = 0; x <= target.x; x++) {
    for (let y = 0; y <= target.y; y++) {
      risk += terrain({ x, y }, depth);
    }
  }
  return risk;
}

function neighbors({ point, equip, time }, depth, target) {
  let options = [];
  let current = terrain(point, depth);
  let add = (p, e) =>
    options.push({ point: p, equip: e, time: time + (e === equip ? 1 : 8) });
  let points = [
    { x: point.x - 1, y: point.y + 0 },
    { x: point.x + 1, y: point.y + 0 },
    { x: point.x + 0, y: point.y - 1 },
    { x: point.x + 0, y: point.y + 1 },
  ].filter(p => p.x >= 0 && p.y >= 0);
  points.forEach(point => {
    let next = terrain(point, depth);
    if (point.x === target.x && point.y === target.y) {
      if (current !== 1 || equip === "gear") add(point, "torch");
      //neither -> gear -> walk -> torch (7 + 1 + 7 = 15)
      else options.push({ point, equip: "torch", time: time + 15 });
    } else if (next === 0) {
      if (current !== 1) add(point, "torch");
      if (current !== 2) add(point, "gear");
    } else if (next === 1) {
      if (current !== 0) add(point, "neither");
      if (current !== 2) add(point, "gear");
    } else if (next === 2) {
      if (current !== 1) add(point, "torch");
      if (current !== 0) add(point, "neither");
    }
  });
  return options;
}

// A* search: states are handled in the order of the time it took to get to
// them + the distance left to the target (the least it would take from there)
export function part2(input) {
  let { depth, target } = parse(input);
  let visited = { torch: [], gear: [], neither: [] };
  let score = a =>
    a.time + Math.abs(a.point.x - target.x) + Math.abs(a.point.y - target.y);
  let queue = new PriorityQueue((a, b) => score(a) - score(b));
  queue.enqueue({ point: { x: 0, y: 0 }, equip: "torch", time: 0 });
  // the geologic index of the target is 0, so its erosion level is just depth
  cache = [];
  (cache[target.y] = [])[target.x] = depth % 20183;
  while (queue.size() > 0) {
    let n = queue.dequeue();
    if (n.point.x === target.x && n.point.y === target.y) {
      return n.time;
    }
    neighbors(n, depth, target).forEach(o => {
      let row = (visited[o.equip][o.point.y] ??= []);
      let best = row[o.point.x];
      if (best === undefined || o.time < best) {
        row[o.point.x] = o.time;
        queue.enqueue(o);
      }
    });
  }
}

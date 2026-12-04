function getNeighbors(map, { x, y }) {
  return [
    map[y][x - 1],
    map[y][x + 1],
    map[y - 1] && map[y - 1][x],
    map[y + 1] && map[y + 1][x],
  ].filter(x => x);
}

// a step into a gate takes us straight to the open tile next to the other gate
// with the same label. with recursion, inner gates also take us one level
// deeper and outer gates take us one level back. in the outermost level (0)
// the outer gates are walls, except for ZZ which is the end
function calcNeighbors(map, next, visited, recursive) {
  let result = getNeighbors(map, next.point)
    .map(p => {
      if (p.gates && p.gates.length === 2) {
        if (!recursive) {
          return {
            point: p.gates.find(g => g !== p).out,
            level: next.level,
            distance: next.distance + 1,
          };
        } else if (next.level > 0 || !p.outer) {
          return {
            point: p.gates.find(g => g !== p).out,
            level: p.outer ? next.level - 1 : next.level + 1,
            distance: next.distance + 1,
          };
        }
      }
      return { point: p, level: next.level, distance: next.distance + 1 };
    })
    .filter(({ point }) => point.c === "." || (point.end && next.level === 0))
    .filter(
      ({ point, level }) => !visited.has(`${point.x},${point.y},${level}`),
    );
  result.forEach(({ point, level }) =>
    visited.add(`${point.x},${point.y},${level}`),
  );
  return result;
}

// a label is two letters, read left to right or top to bottom. the letter
// that is next to an open tile is the gate of the portal: it knows the open
// tile next to it (out), all the gates with the same label (gates) and whether
// it is on the outer edge of the donut (outer)
function parse(input) {
  let portals = {};
  let start = { end: undefined };
  let map = input
    .split("\n")
    .map((line, y) => line.split("").map((p, x) => ({ x, y, c: p })));
  map.forEach(line =>
    line.forEach(p => {
      if (p.c.match(/[A-Z]/)) {
        let portal = getNeighbors(map, p).find(p => p.c.match(/[A-Z]/));
        let gate = [p, portal].sort((a, b) => a.x - b.x + a.y - b.y);
        let name = gate.map(p => p.c).join("");
        let real = gate.find(p => getNeighbors(map, p).find(x => x.c === "."));
        portals[name] = portals[name] || [];
        if (!portals[name].includes(real)) {
          portals[name].push(real);
        }
        real.gates = portals[name];
        real.out = getNeighbors(map, real).find(x => x.c === ".");
        real.outer =
          real.x < 4 ||
          real.y < 4 ||
          line.length - real.x < 4 ||
          map.length - real.y < 4;
        if (name === "AA") {
          start = real.out;
        }
        if (name === "ZZ") {
          real.end = true;
        }
      }
    }),
  );
  return { map, start };
}

function bfs(input, recursive) {
  let { map, start } = parse(input);
  let visited = new Set();
  let queue = [{ point: start, distance: 0, level: 0 }];
  for (let next of queue) {
    if (next.point && next.point.end) {
      // the end is the gate of ZZ, one step after the open tile next to it
      return next.distance - 1;
    }
    queue.push(...calcNeighbors(map, next, visited, recursive));
  }
}

export function part1(input) {
  return bfs(input, false);
}

export function part2(input) {
  return bfs(input, true);
}

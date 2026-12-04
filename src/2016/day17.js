import md5 from "../utils/md5.js";

function getNeighbors(point, [U, D, L, R]) {
  return [
    U && { x: point.x, y: point.y - 1, path: `${point.path}U` },
    D && { x: point.x, y: point.y + 1, path: `${point.path}D` },
    L && { x: point.x - 1, y: point.y, path: `${point.path}L` },
    R && { x: point.x + 1, y: point.y, path: `${point.path}R` },
  ].filter(p => p && p.x >= 0 && p.y >= 0 && p.x <= 3 && p.y <= 3);
}

// Breadth first search, so paths reach the vault ordered by their length.
// The doors depend on the whole path, so there is nothing to mark as visited
// and the search ends when all paths either reached the vault or got stuck.
function solve(passcode, shortest = true) {
  let queue = [{ x: 0, y: 0, path: "" }],
    max = -1;
  while (queue.length > 0) {
    let next = queue.shift();
    if (next.x === 3 && next.y === 3) {
      if (shortest) {
        return next.path;
      } else {
        max = Math.max(max, next.path.length);
      }
    } else {
      let doors = md5(passcode + next.path)
        .slice(0, 4)
        .split("")
        .map(x => "bcdef".includes(x));
      queue = queue.concat(
        getNeighbors(next, [doors[0], doors[1], doors[2], doors[3]]),
      );
    }
  }
  return max;
}

export function part1(input) {
  return solve(input, true);
}

export function part2(input) {
  return solve(input, false);
}

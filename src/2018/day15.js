const pos = ({ x, y }) => y * 1000 + x; // a unique number per square
const count = (units, type) => units.filter(u => u.type === type).length;
const readingOrder = (a, b) => a.y - b.y || a.x - b.x;
// the four adjacent squares, in reading order
const adjacent = ({ x, y }) => [
  { x, y: y - 1 },
  { x: x - 1, y },
  { x: x + 1, y },
  { x, y: y + 1 },
];

function attackIfPossible(units, unit) {
  let inRange = u => Math.abs(u.x - unit.x) + Math.abs(u.y - unit.y) === 1;
  let target = units
    .filter(u => u.type !== unit.type && inRange(u))
    .sort((a, b) => a.hp - b.hp || readingOrder(a, b))
    .shift();
  if (target) {
    target.hp -= unit.attack;
    if (target.hp <= 0) {
      units.splice(units.indexOf(target), 1);
    }
  }
  return !!target;
}

function neighbors(map, next, forbidden) {
  let result = adjacent(next)
    .filter(p => map[p.y]?.[p.x] === "." && !forbidden.has(pos(p)))
    .map(p => ({ ...p, move: next.move || p, length: next.length + 1 }));
  result.forEach(n => forbidden.add(pos(n)));
  return result;
}

function moveIfPossible(map, units, unit) {
  let enemies = units.filter(u => u.type !== unit.type);
  let inRange = new Set(enemies.flatMap(adjacent).map(pos));
  let solutionLength = Infinity;
  let solutions = [];
  let queue = [{ x: unit.x, y: unit.y, length: 0 }];
  let forbidden = new Set(units.map(pos));
  // breadth first search from the unit. squares are expanded in reading order,
  // so the first path that reaches a square is also the one whose first step
  // is first in reading order - we keep that first step in `move`
  while (queue.length > 0 && queue[0].length <= solutionLength) {
    let next = queue.shift();
    if (inRange.has(pos(next))) {
      solutions.push(next);
      solutionLength = next.length;
    }
    queue.push(...neighbors(map, next, forbidden));
  }
  if (solutions.length > 0) {
    solutions.sort(readingOrder);
    Object.assign(unit, solutions.shift().move);
  }
}

// returns false if combat ended before all units took their turn
function round(map, units) {
  units.sort(readingOrder);
  for (let i = 0; i < units.length; i++) {
    if (count(units, "E") === 0 || count(units, "G") === 0) {
      return false;
    }
    let unit = units[i];
    if (!attackIfPossible(units, unit)) {
      moveIfPossible(map, units, unit);
      attackIfPossible(units, unit);
    }
    i = units.indexOf(unit); //in case something was removed
  }
  return true;
}

function fight(input, elfBoost = 0) {
  let rounds = 0;
  let units = [];
  let map = input.replace(/[EG]/g, ".").split("\n");
  input.split("\n").forEach((row, y) =>
    row.split("").forEach((cell, x) => {
      if (cell === "E") {
        units.push({ type: "E", hp: 200, attack: 3 + elfBoost, x, y });
      } else if (cell === "G") {
        units.push({ type: "G", hp: 200, attack: 3, x, y });
      }
    }),
  );
  let elves = count(units, "E");
  // in part 2 there is no point to go on once an elf died
  while (round(map, units) && (elfBoost === 0 || count(units, "E") === elves)) {
    rounds++;
  }
  return { rounds, units };
}

function outcome({ rounds, units }) {
  return rounds * units.reduce((sum, u) => sum + u.hp, 0);
}

export function part1(input) {
  return outcome(fight(input));
}

export function part2(input) {
  let elfCount = input.match(/E/g).length;
  let elfBoost = 1;
  let result;
  do {
    result = fight(input, elfBoost);
    elfBoost++;
  } while (elfCount !== count(result.units, "E"));
  return outcome(result);
}

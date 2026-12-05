import { execute } from "./day09.js";

// the input is the program of the robot, or what its camera shows (like in
// the examples)
function createMap(input, commands) {
  if (input.includes("#")) return input.split("\n").map(l => l.split(""));

  let output = [];

  let user = {
    input: () => commands.shift(),
    output: x => output.push(x),
    base: 0,
  };
  let ops = input.split(",").map(Number);
  let ip = 0;

  ops[0] = commands ? 2 : ops[0];
  while (ops[ip] % 100 !== 99) {
    ip = execute(ops, ip, user);
  }

  let map = output.map(x => String.fromCharCode(x)).join("");
  if (commands) {
    return output.at(-1);
  } else {
    return map.split("\n").map(l => l.split(""));
  }
}

function getNeighbors(map, x, y) {
  return [
    map[y - 1] && map[y - 1][x],
    map[y + 1] && map[y + 1][x],
    map[y][x - 1],
    map[y][x + 1],
  ].filter(c => c === "#");
}

// how many steps of scaffold are there from x,y in the direction c
function getLine(map, x, y, c) {
  let move = {
    "^": ({ x, y }) => ({ x, y: y - 1 }),
    "v": ({ x, y }) => ({ x, y: y + 1 }),
    "<": ({ x, y }) => ({ x: x - 1, y }),
    ">": ({ x, y }) => ({ x: x + 1, y }),
  };
  let point = move[c]({ x, y });
  while (map[point.y] && map[point.y][point.x] === "#") {
    point = move[c](point);
  }
  return Math.abs(point.x - x) + Math.abs(point.y - y) - 1;
}

// the scaffold is one long line that crosses itself, so the robot visits all
// of it by always going straight until the scaffold ends and then turning to
// the side where it continues. the result looks like ["L", 10, "R", 8, ...]
function findRoute(map) {
  let result = [];
  let c = map
    .reduce((prev, line) => prev.concat(line), [])
    .find(c => "^v<>".includes(c));
  let y = map.findIndex(line => line.includes(c));
  let x = map[y].indexOf(c);
  let current = { x, y, c };

  do {
    if (current.c === "v" || current.c === "^") {
      let lineWest = getLine(map, current.x, current.y, "<");
      let lineEast = getLine(map, current.x, current.y, ">");
      if (lineWest > 0) {
        result.push(current.c === "^" ? "L" : "R", lineWest);
        current = { c: "<", x: current.x - lineWest, y: current.y };
      } else if (lineEast > 0) {
        result.push(current.c === "^" ? "R" : "L", lineEast);
        current = { c: ">", x: current.x + lineEast, y: current.y };
      }
    } else if (current.c === "<" || current.c === ">") {
      let lineNorth = getLine(map, current.x, current.y, "^");
      let lineSouth = getLine(map, current.x, current.y, "v");
      if (lineNorth > 0) {
        result.push(current.c === ">" ? "L" : "R", lineNorth);
        current = { c: "^", x: current.x, y: current.y - lineNorth };
      } else if (lineSouth > 0) {
        result.push(current.c === ">" ? "R" : "L", lineSouth);
        current = { c: "v", x: current.x, y: current.y + lineSouth };
      }
    }
  } while (getNeighbors(map, current.x, current.y).length > 1);

  return result;
}

export function part1(input) {
  let map = createMap(input);
  let calc = 0;
  map.forEach((line, y) => {
    line.forEach((c, x) => {
      if (c === "#") {
        if (getNeighbors(map, x, y).length > 2) {
          calc += x * y;
        }
      }
    });
  });
  return calc;
}

export function part2(input) {
  let map = createMap(input);
  let route = findRoute(map).join(",");
  // split the route to three movement functions of at most 20 characters:
  // the route starts with A, then A may repeat, then comes B, then A and B may
  // repeat, then comes C and then all of them may repeat until the route ends
  let [, A, B, C] = `${route},`.match(
    /^(.{1,20}),(?:\1,)*(.{1,20}),(?:\1,|\2,)*(.{1,20}),(?:\1,|\2,|\3,)*$/,
  );
  let main = route
    .replace(new RegExp(A, "g"), "A")
    .replace(new RegExp(B, "g"), "B")
    .replace(new RegExp(C, "g"), "C");

  let commands = [main, A, B, C, "n", ""]
    .join("\n")
    .split("")
    .map(x => x.charCodeAt(0));
  return createMap(input, commands);
}

let dic = {
  "|": ["UP", "DOWN"],
  "-": ["LEFT", "RIGHT"],
  "L": ["UP", "RIGHT"],
  "J": ["UP", "LEFT"],
  "7": ["DOWN", "LEFT"],
  "F": ["DOWN", "RIGHT"],
};

// finds which pipe is under the S, according to the neighbors connecting to it
function start(map, { UP, DOWN, LEFT, RIGHT }) {
  let S = [];
  if ("|7F".includes(map[UP.y]?.[UP.x])) S.push("UP");
  if ("|LJ".includes(map[DOWN.y]?.[DOWN.x])) S.push("DOWN");
  if ("-LF".includes(map[LEFT.y]?.[LEFT.x])) S.push("LEFT");
  if ("-J7".includes(map[RIGHT.y]?.[RIGHT.x])) S.push("RIGHT");
  return Object.keys(dic).find(key => dic[key].join("_") === S.join("_"));
}

// walks the loop in both directions, starting at S, until the two walks meet
function solve(input) {
  let map = input.split("\n").map(line => line.split(""));
  let y = map.findIndex(line => line.includes("S"));
  let x = map[y].findIndex(c => c === "S");
  let queue = [{ x, y, steps: 0 }];
  let visited = new Set([`${x},${y}`]);
  let max = 0;
  while (queue.length > 0) {
    let current = queue.shift();
    let neighbors = {
      UP: { x: current.x, y: current.y - 1, steps: current.steps + 1 },
      DOWN: { x: current.x, y: current.y + 1, steps: current.steps + 1 },
      LEFT: { x: current.x - 1, y: current.y, steps: current.steps + 1 },
      RIGHT: { x: current.x + 1, y: current.y, steps: current.steps + 1 },
    };
    if (map[current.y][current.x] === "S") {
      map[current.y][current.x] = start(map, neighbors);
    }
    let next = dic[map[current.y][current.x]].map(dir => neighbors[dir]);
    next = next.filter(({ x, y }) => !visited.has(`${x},${y}`));
    next.forEach(({ x, y }) => visited.add(`${x},${y}`));
    max = Math.max(max, current.steps);
    queue.push(...next);
  }
  return { max, map, visited };
}

// each tile becomes 3x3 tiles, where a pipe is drawn with "#" towards the
// sides it connects to, so "F" for example becomes:
// ...
// .F#
// .#.
function zoomin(map) {
  let big = [];
  for (let yi = 0; yi < map.length; yi++) {
    let line1 = [];
    let line2 = [];
    let line3 = [];
    for (let xi = 0; xi < map[yi].length; xi++) {
      let [UP, DOWN, LEFT, RIGHT] = ["UP", "DOWN", "LEFT", "RIGHT"].map(x =>
        (dic[map[yi][xi]] || []).includes(x) ? "#" : ".",
      );
      line1.push(".", UP, ".");
      line2.push(LEFT, map[yi][xi], RIGHT);
      line3.push(".", DOWN, ".");
    }
    big.push(line1, line2, line3);
  }
  return big;
}

// takes only the center of each 3x3 tiles, which is the original tile
function zoomout(map) {
  let small = [];
  for (let y = 0; y < map.length; y += 3) {
    let line = [];
    for (let x = 0; x < map[y].length; x += 3) line.push(map[y + 1][x + 1]);
    small.push(line);
  }
  return small;
}

// marks all the ground which is reachable from x,y as outside ("O")
function flood(map, x, y) {
  let stack = [{ x, y }];
  map[y][x] = "O";
  while (stack.length > 0) {
    let current = stack.pop();
    let neighbors = [
      { x: current.x, y: current.y - 1 },
      { x: current.x, y: current.y + 1 },
      { x: current.x - 1, y: current.y },
      { x: current.x + 1, y: current.y },
    ];
    for (let { x, y } of neighbors) {
      if (map[y]?.[x] === ".") {
        map[y][x] = "O";
        stack.push({ x, y });
      }
    }
  }
}

export function part1(input) {
  let { max } = solve(input);
  return max;
}

// tiles which are enclosed by the loop can't be found with a simple flood
// from the outside, since the flood needs to squeeze between adjacent pipes.
// zooming in, so every tile becomes 3x3 tiles, opens a gap between such pipes
export function part2(input) {
  let { map, visited } = solve(input);
  // pipes which are not part of the loop are the same as ground
  map = map.map((line, y) => {
    return line.map((c, x) => (visited.has(`${x},${y}`) ? c : "."));
  });
  let big = zoomin(map);
  // the edges of the zoomed in map are all ground, connected to each other
  flood(big, 0, 0);
  let small = zoomout(big);
  // ground which the flood did not reach is enclosed by the loop
  return small.flat().filter(c => c === ".").length;
}

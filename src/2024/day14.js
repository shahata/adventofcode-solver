function parse(input) {
  return input.split("\n").map(line => {
    let [, px, py, vx, vy] = line.match(/p=(.+),(.+) v=(.+),(.+)/);
    return { px: +px, py: +py, vx: +vx, vy: +vy };
  });
}

// moves every robot one second ahead, wrapping around the edges
function step(robots, w, h) {
  robots.forEach(robot => {
    robot.px = (w + robot.px + robot.vx) % w;
    robot.py = (h + robot.py + robot.vy) % h;
  });
}

export function part1(input, w = 101, h = 103) {
  let robots = parse(input);
  for (let i = 1; i <= 100; i++) step(robots, w, h);
  let quadrants = [0, 0, 0, 0];
  let middleX = (w - 1) / 2;
  let middleY = (h - 1) / 2;
  robots.forEach(robot => {
    if (robot.px < middleX && robot.py < middleY) quadrants[0]++;
    if (robot.px > middleX && robot.py < middleY) quadrants[1]++;
    if (robot.px < middleX && robot.py > middleY) quadrants[2]++;
    if (robot.px > middleX && robot.py > middleY) quadrants[3]++;
  });
  return quadrants.reduce((a, b) => a * b, 1);
}

// The puzzle does not say what the Christmas tree looks like, this is the
// picture that the robots form (found by printing the map)
let tree = [
  "###############################",
  "#.............................#",
  "#.............................#",
  "#.............................#",
  "#.............................#",
  "#..............#..............#",
  "#.............###.............#",
  "#............#####............#",
  "#...........#######...........#",
  "#..........#########..........#",
  "#............#####............#",
  "#...........#######...........#",
  "#..........#########..........#",
  "#.........###########.........#",
  "#........#############........#",
  "#..........#########..........#",
  "#.........###########.........#",
  "#........#############........#",
  "#.......###############.......#",
  "#......#################......#",
  "#........#############........#",
  "#.......###############.......#",
  "#......#################......#",
  "#.....###################.....#",
  "#....#####################....#",
  "#.............###.............#",
  "#.............###.............#",
  "#.............###.............#",
  "#.............................#",
  "#.............................#",
  "#.............................#",
  "#.............................#",
  "###############################",
];

export function part2(input, w = 101, h = 103) {
  let robots = parse(input);
  // after w * h seconds all robots are back where they started
  for (let i = 1; i <= w * h; i++) {
    step(robots, w, h);
    // the top of the frame needs a full line of robots in a single row, so
    // most of the time there is no need to draw the map in order to rule it out
    let robotsInRow = new Array(h).fill(0);
    robots.forEach(robot => robotsInRow[robot.py]++);
    if (robotsInRow.every(count => count < tree[0].length)) continue;

    let map = new Array(h).fill().map(() => new Array(w).fill("."));
    robots.forEach(robot => (map[robot.py][robot.px] = "#"));
    let match = 0;
    for (let y = 0; y < h; y++) {
      if (map[y].join("").includes(tree[match])) {
        match++;
        if (match === tree.length) return i;
      } else if (match > 0) {
        match = 0;
        y--;
      }
    }
  }
}

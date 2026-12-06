function addToConnections(connections, from, to) {
  connections[from] ??= { to: [] };
  connections[from].to.push(...to);
}

function place(grid, connections, key, position) {
  let { x, y } = position;
  let available = [
    { x: x + 1, y },
    { x, y: y + 1 },
    { x: x - 1, y },
    { x, y: y - 1 },
  ].filter(({ x, y }) => grid[y]?.[x] === null);
  if (available.length > 1) {
    available = available.filter(
      ({ x, y }) =>
        x === 0 || y === 0 || x === grid.length - 1 || y === grid.length - 1,
    );
  }
  grid[available[0].y][available[0].x] = key;
  connections[key].position = available[0];
}

function fillGrid(grid, connections, corners, frame, rotation) {
  grid[0][0] = corners[rotation % 4];
  grid[0][1] = connections[grid[0][0]].to[Math.floor(rotation / 4)];
  connections[grid[0][0]].position = { x: 0, y: 0 };
  connections[grid[0][1]].position = { x: 1, y: 0 };
  let open = [grid[0][0], grid[0][1]];
  while (open.length > 0) {
    let next = [];
    for (let key of open) {
      let unplaced = connections[key].to.filter(
        toNode => !connections[toNode].position,
      );
      if (unplaced.length > 1) {
        unplaced = unplaced.filter(toNode => frame.includes(toNode));
        next.push(key);
      }
      if (unplaced.length === 1) {
        place(grid, connections, unplaced[0], connections[key].position);
        next.push(unplaced[0]);
      }
    }
    open = next;
  }
}

function createGrid(input, rotation = 0) {
  let connections = {};
  input.split("\n").forEach(line => {
    let [from, to] = line.split("-");
    to = to.split(",");
    addToConnections(connections, from, to);
    to.forEach(toNode => addToConnections(connections, toNode, [from]));
  });
  let keys = Object.keys(connections);
  let size = Math.sqrt(keys.length);
  let grid = Array.from({ length: size }, () => Array(size).fill(null));
  let corners = keys.filter(key => connections[key].to.length === 2);
  let frame = keys.filter(key => connections[key].to.length <= 3);
  fillGrid(grid, connections, corners, frame, rotation);
  return { grid, connections };
}

export function part1(input) {
  let { grid } = createGrid(input);
  let middle = Math.floor(grid.length / 2);
  return grid[middle][middle];
}

export function part2(
  input,
  coordinates = ["47,30", "29,59", "56,35"],
  find = "2026",
) {
  let [oneY, oneX] = coordinates[0].split(",").map(Number);
  for (let i = 0; i < 8; i++) {
    let { connections } = createGrid(input, i);
    let { x, y } = connections["1"].position;
    let locate = key => {
      let position = connections[key].position;
      return [position.y - y + oneY, position.x - x + oneX].join(",");
    };
    if (locate("2") === coordinates[1] && locate("3") === coordinates[2]) {
      return locate(find);
    }
  }
}

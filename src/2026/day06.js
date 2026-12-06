function addToConnections(connections, from, to) {
  if (!connections[from]) {
    connections[from] = { to: [] };
  }
  connections[from].to = connections[from].to.concat(to);
}

function place(grid, connections, key, position) {
  let { x, y } = position;
  let available = [
    { x: x + 1, y },
    { x, y: y + 1 },
    { x: x - 1, y },
    { x, y: y - 1 },
  ].filter(
    ({ x, y }) =>
      x >= 0 &&
      y >= 0 &&
      x < grid.length &&
      y < grid.length &&
      grid[y][x] === null,
  );
  if (available.length > 1) {
    available = available.filter(
      ({ x, y }) =>
        x === 0 || y === 0 || x === grid.length - 1 || y === grid.length - 1,
    );
  }
  if (available.length === 1) {
    let { x, y } = available[0];
    grid[y][x] = key;
    connections[key].position = { x, y };
  }
}

function createGrid(input, rotation = 0) {
  let connections = {};
  input.split("\n").forEach(line => {
    let [from, to] = line.split("-");
    from = parseInt(from);
    to = to.split(",").map(Number);
    addToConnections(connections, from, to);
    to.forEach(toNode => addToConnections(connections, toNode, [from]));
  });
  let size = Math.sqrt(Object.keys(connections).length);
  let corners = Object.keys(connections)
    .filter(key => connections[key].to.length === 2)
    .map(Number);
  let frame = Object.keys(connections)
    .filter(key => connections[key].to.length <= 3)
    .map(Number);
  let grid = Array.from({ length: size }, () => Array(size).fill(null));
  grid[0][0] = corners[rotation % 4];
  grid[0][1] = connections[corners[rotation % 4]].to[Math.floor(rotation / 4)];
  connections[grid[0][0]].position = { x: 0, y: 0 };
  connections[grid[0][1]].position = { x: 1, y: 0 };
  let open = [grid[0][0], grid[0][1]];
  while (open.length > 0) {
    let next = [];
    for (let i = 0; i < open.length; i++) {
      let key = open[i];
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
  return { grid, size };
}

export function part1(input) {
  let { grid, size } = createGrid(input);
  return grid[Math.floor(size / 2)][Math.floor(size / 2)];
}

export function part2(
  input,
  coordinates = ["47,30", "29,59", "56,35"],
  find = 2026,
) {
  let offsets = coordinates.map(offset => offset.split(",").map(Number));
  for (let i = 0; i < 8; i++) {
    let { grid } = createGrid(input, i);
    let oneYLocation = grid.findIndex(row => row.includes(1));
    let oneXLocation = grid[oneYLocation].indexOf(1);
    let findYLocation = grid.findIndex(row => row.includes(find));
    let findXLocation = grid[findYLocation].indexOf(find);
    let twoYLocation = oneYLocation + (offsets[1][0] - offsets[0][0]);
    let twoXLocation = oneXLocation + (offsets[1][1] - offsets[0][1]);
    let threeYLocation = oneYLocation + (offsets[2][0] - offsets[0][0]);
    let threeXLocation = oneXLocation + (offsets[2][1] - offsets[0][1]);
    if (
      grid[twoYLocation]?.[twoXLocation] === 2 &&
      grid[threeYLocation]?.[threeXLocation] === 3
    ) {
      return [
        findYLocation - oneYLocation + offsets[0][0],
        findXLocation - oneXLocation + offsets[0][1],
      ].join(",");
    }
  }
}

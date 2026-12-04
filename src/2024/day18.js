export function part1(input, wh = 70, fallen = 1024) {
  let bytes = input.split("\n");
  let queue = [{ x: 0, y: 0, steps: 0 }];
  // corrupted cells are marked as visited, so the search never enters them
  let visited = new Set(bytes.slice(0, fallen).concat("0,0"));
  while (queue.length) {
    let curr = queue.shift();
    if (curr.x === wh && curr.y === wh) return curr.steps;
    let neighbors = [
      { x: curr.x + 1, y: curr.y },
      { x: curr.x - 1, y: curr.y },
      { x: curr.x, y: curr.y + 1 },
      { x: curr.x, y: curr.y - 1 },
    ].filter(
      ({ x, y }) =>
        x >= 0 && x <= wh && y >= 0 && y <= wh && !visited.has(`${x},${y}`),
    );
    neighbors.forEach(neighbor => {
      visited.add(`${neighbor.x},${neighbor.y}`);
      queue.push({ ...neighbor, steps: curr.steps + 1 });
    });
  }
}

export function part2(input, wh = 70, fallen = 1024) {
  let bytes = input.split("\n");
  // Once the exit is cut off, more bytes are not going to open it again, so
  // we can binary search for the first number of bytes that has no path:
  // there is a path after `open` bytes and there is none after `blocked` bytes
  let open = fallen;
  let blocked = bytes.length;
  while (blocked - open > 1) {
    let middle = Math.floor((open + blocked) / 2);
    if (part1(input, wh, middle)) open = middle;
    else blocked = middle;
  }
  return bytes[blocked - 1];
}

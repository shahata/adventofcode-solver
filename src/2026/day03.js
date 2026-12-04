const isTree = (map, row, col) => map[row]?.[col] === "#";

export function part1(input) {
  let count = 0;
  let map = input.split("\n");
  // take every pair of trees on the same row as the top side of a square
  // and look for the two bottom corners
  for (let row = 0; row < map.length - 1; row++) {
    for (let left = 0; left < map[row].length - 1; left++) {
      if (!isTree(map, row, left)) continue;
      for (let right = left + 1; right < map[row].length; right++) {
        if (!isTree(map, row, right)) continue;
        let size = right - left;
        if (isTree(map, row + size, left) && isTree(map, row + size, right)) {
          count++;
        }
      }
    }
  }
  return count;
}

export function part2(input) {
  let count = 0;
  let map = input.split("\n");
  // Take every pair of trees as one side of a square and turn that side by
  // 90 degrees to find the two other corners. Requiring the second tree to
  // be to the right and not above the first leaves two parallel sides of
  // each square, and since the turn is always downwards only the upper one
  // of them finds this square, so each square is counted once.
  for (let row1 = 0; row1 < map.length - 1; row1++) {
    for (let col1 = 0; col1 < map[row1].length - 1; col1++) {
      if (!isTree(map, row1, col1)) continue;
      for (let row2 = row1; row2 < map.length; row2++) {
        for (let col2 = col1 + 1; col2 < map[row2].length; col2++) {
          if (!isTree(map, row2, col2)) continue;
          let down = row2 - row1;
          let right = col2 - col1;
          if (
            isTree(map, row1 + right, col1 - down) &&
            isTree(map, row2 + right, col2 - down)
          ) {
            count++;
          }
        }
      }
    }
  }
  return count;
}

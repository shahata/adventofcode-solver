function parse(input) {
  return input
    .split("\n")
    .map(line => line.split("").map(x => ({ height: +x, visible: false })));
}

// a tree is visible from where we look if it is taller than all trees before
// it, returns the tallest height seen so far
function calcVisibility(tree, max) {
  if (tree.height > max) {
    tree.visible = true;
    max = tree.height;
  }
  return max;
}

export function part1(input) {
  let map = parse(input);
  // look along every row from the left and from the right
  for (let i = 0; i < map.length; i++) {
    for (let j = 0, max = -1; j < map[i].length; j++) {
      max = calcVisibility(map[i][j], max);
    }
    for (let j = map[i].length - 1, max = -1; j >= 0; j--) {
      max = calcVisibility(map[i][j], max);
    }
  }
  // look along every column from the top and from the bottom
  for (let j = 0; j < map[0].length; j++) {
    for (let i = 0, max = -1; i < map.length; i++) {
      max = calcVisibility(map[i][j], max);
    }
    for (let i = map.length - 1, max = -1; i >= 0; i--) {
      max = calcVisibility(map[i][j], max);
    }
  }
  let count = 0;
  for (let line of map) {
    count += line.filter(x => x.visible).length;
  }
  return count;
}

// number of trees seen from tree i,j when looking in direction di,dj
function viewingDistance(map, i, j, di, dj) {
  let distance = 0;
  let height = map[i][j].height;
  while (map[i + di]?.[j + dj]) {
    i += di;
    j += dj;
    distance++;
    if (map[i][j].height >= height) break;
  }
  return distance;
}

function calcScore(map, i, j) {
  return (
    viewingDistance(map, i, j, 1, 0) *
    viewingDistance(map, i, j, -1, 0) *
    viewingDistance(map, i, j, 0, 1) *
    viewingDistance(map, i, j, 0, -1)
  );
}

export function part2(input) {
  let map = parse(input);
  let max = 0;
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i].length; j++) {
      let score = calcScore(map, i, j);
      if (score > max) max = score;
    }
  }
  return max;
}

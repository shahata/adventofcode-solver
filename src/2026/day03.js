export function part1(input) {
  let count = 0;
  input = input.split("\n");
  for (let i = 0; i < input.length - 1; i++) {
    let indexes = input[i]
      .split("")
      .map((c, idx) => (c === "#" ? idx : -1))
      .filter(idx => idx !== -1);
    for (let j = 0; j < indexes.length - 1; j++) {
      for (let k = j + 1; k < indexes.length; k++) {
        let distance = indexes[k] - indexes[j];
        if (
          input[i + distance] &&
          input[i + distance][indexes[j]] === "#" &&
          input[i + distance][indexes[k]] === "#"
        ) {
          count++;
        }
      }
    }
  }
  return count;
}

export function part2(input) {
  let count = 0;
  input = input.split("\n");
  for (let i = 0; i < input.length - 1; i++) {
    for (let j = 0; j < input[i].length - 1; j++) {
      for (let i1 = i; i1 < input.length; i1++) {
        for (let j1 = j + 1; j1 < input[i1].length; j1++) {
          let ydistance = i1 - i;
          let xdistance = j1 - j;
          if (
            input[i][j] === "#" &&
            input[i1][j1] === "#" &&
            input[i + xdistance]?.[j - ydistance] === "#" &&
            input[i1 + xdistance]?.[j1 - ydistance] === "#"
          ) {
            count++;
          }
        }
      }
    }
  }
  return count;
}

export function part1(input) {
  let count = 0;
  input = input.split("\n");
  for (let i = 0; i < input.length - 1; i++) {
    for (let j = 0; j < input[i].length - 1; j++) {
      if (input[i][j] !== "#") continue;
      for (let j1 = j + 1; j1 < input[i].length; j1++) {
        if (input[i][j1] !== "#") continue;
        let xdistance = j1 - j;
        if (
          input[i + xdistance]?.[j] === "#" &&
          input[i + xdistance]?.[j1] === "#"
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
      if (input[i][j] !== "#") continue;
      for (let i1 = i; i1 < input.length; i1++) {
        for (let j1 = j + 1; j1 < input[i1].length; j1++) {
          if (input[i1][j1] !== "#") continue;
          let ydistance = i1 - i;
          let xdistance = j1 - j;
          if (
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

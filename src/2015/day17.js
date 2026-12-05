// result[n] = number of combinations that use exactly n boxes
function combinations(input, fill) {
  let boxes = input.split("\n").map(Number);
  let result = new Array(boxes.length + 1).fill(0);

  // each box is either used or not, stop as soon as we overfill
  function count(index, left, used) {
    if (left === 0) {
      result[used]++;
    } else if (left > 0 && index < boxes.length) {
      count(index + 1, left - boxes[index], used + 1);
      count(index + 1, left, used);
    }
  }
  count(0, fill, 0);

  return result;
}

export function part1(input, fill = 150) {
  return combinations(input, fill).reduce((sum, x) => sum + x);
}

export function part2(input, fill = 150) {
  return combinations(input, fill).find(x => x > 0);
}

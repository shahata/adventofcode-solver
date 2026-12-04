export function day(input, fill = 150) {
  let boxes = input.split("\n").map(Number);
  // result[n] = number of combinations that use exactly n boxes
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

  return {
    part1: result.reduce((sum, x) => sum + x),
    part2: result.find(x => x > 0),
  };
}

const SIZE = 300;

function powerLevel(x, y, serial) {
  let rackId = x + 10;
  let mul = (rackId * y + serial) * rackId;
  return Math.floor((mul % 1000) / 100) - 5;
}

// sums[y][x] is the total power of the rectangle from 1,1 to x,y
function summedAreaTable(serial) {
  let sums = Array.from({ length: SIZE + 1 }, () => new Int32Array(SIZE + 1));
  for (let y = 1; y <= SIZE; y++) {
    for (let x = 1; x <= SIZE; x++) {
      sums[y][x] =
        powerLevel(x, y, serial) +
        sums[y - 1][x] +
        sums[y][x - 1] -
        sums[y - 1][x - 1];
    }
  }
  return sums;
}

function findMax(sums, sizes) {
  let max = { sum: -Infinity };
  for (let size of sizes) {
    for (let y = size; y <= SIZE; y++) {
      for (let x = size; x <= SIZE; x++) {
        // total power of the square whose bottom right cell is x,y
        let sum =
          sums[y][x] -
          sums[y - size][x] -
          sums[y][x - size] +
          sums[y - size][x - size];
        if (sum > max.sum) {
          max = { sum, x: x - size + 1, y: y - size + 1, size };
        }
      }
    }
  }
  return max;
}

export function part1(input) {
  let { x, y } = findMax(summedAreaTable(+input), [3]);
  return `${x},${y}`;
}

export function part2(input) {
  let sizes = Array.from({ length: SIZE }, (_, i) => i + 1);
  let { x, y, size } = findMax(summedAreaTable(+input), sizes);
  return `${x},${y},${size}`;
}

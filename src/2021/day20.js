// The image is infinite, but everything outside of the area we keep looks the
// same, so we surround the image with two more rows and columns of whatever
// is out there (c) before every enhancement. After it the corner pixel tells
// us what the outside turned into: in real inputs a dark pixel surrounded by
// dark pixels becomes lit (the algorithm starts with #), so it keeps flipping.
function buffer(image, c) {
  image = image.map(line => [c, c, ...line, c, c]);
  let e = new Array(image[0].length).fill(c);
  return [e, e, ...image, e, e];
}

function enhance(image, algorithm) {
  let next = new Array(image.length).fill().map(() => []);
  let get = (i, j) => image[i]?.[j] ?? image[0][0];
  for (let i = 0; i < image.length; i++) {
    for (let j = 0; j < image[0].length; j++) {
      let area = [
        get(i - 1, j - 1),
        get(i - 1, j + 0),
        get(i - 1, j + 1),
        get(i + 0, j - 1),
        get(i + 0, j + 0),
        get(i + 0, j + 1),
        get(i + 1, j - 1),
        get(i + 1, j + 0),
        get(i + 1, j + 1),
      ];
      let index = area.reduce((number, bit) => number * 2 + bit, 0);
      next[i][j] = algorithm[index];
    }
  }
  return next;
}

export function part1(input, times = 2) {
  // light pixels are 1 and dark pixels are 0
  let toBits = line => line.split("").map(c => (c === "#" ? 1 : 0));
  let [algorithm, image] = input.split("\n\n");
  algorithm = toBits(algorithm);
  image = image.split("\n").map(toBits);
  for (let i = 0; i < times; i++) {
    image = buffer(image, i === 0 ? 0 : image[0][0]);
    image = enhance(image, algorithm);
  }
  return image.flat().filter(x => x === 1).length;
}

export function part2(input) {
  return part1(input, 50);
}

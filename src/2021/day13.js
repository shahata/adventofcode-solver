import { ocr } from "../utils/ocr.js";

function fold(input, total = Infinity) {
  let [dots, folds] = input.split("\n\n");
  dots = dots.split("\n").map(line => line.split(",").map(Number));
  folds = folds.split("\n").map(line => {
    let [axis, number] = line.replace("fold along ", "").split("=");
    return { axis, number: +number };
  });
  let maxX = Math.max(...dots.map(l => l[0])) + 1;
  let maxY = Math.max(...dots.map(l => l[1])) + 1;
  let paper = new Array(maxY).fill().map(() => new Array(maxX).fill("."));
  dots.forEach(([x, y]) => (paper[y][x] = "#"));
  // the part after the fold line is cut off, and each of its dots is put
  // at the same distance before the line as it was after it
  for (let { axis, number } of folds.slice(0, total)) {
    if (axis === "x") {
      let rest = paper.map(line => line.slice(number + 1));
      paper = paper.map(line => line.slice(0, number));
      rest.forEach((line, y) =>
        line.forEach((value, x) => {
          if (value === "#") paper[y][number - x - 1] = value;
        }),
      );
    } else if (axis === "y") {
      let rest = paper.slice(number + 1);
      paper = paper.slice(0, number);
      rest.forEach((line, y) =>
        line.forEach((value, x) => {
          if (value === "#") paper[number - y - 1][x] = value;
        }),
      );
    }
  }
  return paper;
}

export function part1(input) {
  let paper = fold(input, 1);
  return paper.flat().filter(value => value === "#").length;
}

export function part2(input) {
  let paper = fold(input);
  return ocr(paper.map(line => line.join("")).join("\n"));
}

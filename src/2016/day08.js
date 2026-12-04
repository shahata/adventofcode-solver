import { ocr } from "../utils/ocr.js";

function init(width, height) {
  return new Array(height).fill().map(() => new Array(width).fill(false));
}

function rect(screen, width, height) {
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      screen[y][x] = true;
    }
  }
  return screen;
}

// pixels that fall off the right end appear at the left end
function rotateRow(screen, y, by) {
  let moved = screen[y].splice(-by, by);
  screen[y] = moved.concat(screen[y]);
  return screen;
}

// turns rows into columns and columns into rows
function flip(screen) {
  return screen[0].map((_, i) => screen.map(row => row[i]));
}

// rotating a column is the same as rotating a row of the flipped screen
function rotateColumn(screen, x, by) {
  return flip(rotateRow(flip(screen), x, by));
}

function parseCommand(command) {
  if (command.startsWith("rect")) {
    let [, width, height] = command.match(/^rect (\d+)x(\d+)$/);
    return screen => rect(screen, +width, +height);
  } else if (command.startsWith("rotate row")) {
    let [, y, by] = command.match(/^rotate row y=(\d+) by (\d+)$/);
    return screen => rotateRow(screen, +y, +by);
  } else if (command.startsWith("rotate column")) {
    let [, x, by] = command.match(/^rotate column x=(\d+) by (\d+)$/);
    return screen => rotateColumn(screen, +x, +by);
  }
}

function solve(input, width, height) {
  return input
    .split("\n")
    .map(parseCommand)
    .reduce((screen, command) => command(screen), init(width, height));
}

export function part1(input, width = 50, height = 6) {
  let screen = solve(input, width, height);
  return screen.flat().filter(lit => lit).length;
}

export function part2(input, width = 50, height = 6) {
  let screen = solve(input, width, height);
  return ocr(
    screen.map(row => row.map(lit => (lit ? "#" : ".")).join("")).join("\n"),
  );
}

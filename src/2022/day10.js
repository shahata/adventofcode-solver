import { ocr } from "../utils/ocr.js";

export function part1(input) {
  let lines = input.split("\n");
  let sum = 0;
  let cycle = 0;
  let x = 1;
  // called once for every cycle, x is the value of X during that cycle
  function progress() {
    cycle++;
    if ([20, 60, 100, 140, 180, 220].includes(cycle)) {
      sum += x * cycle;
    }
  }
  for (let line of lines) {
    if (line === "noop") progress();
    else {
      // addx takes two cycles and changes X only after they end
      progress();
      progress();
      x += +line.split(" ").pop();
    }
  }
  return sum;
}

export function part2(input) {
  let lines = input.split("\n");
  let result = "";
  let cycle = 0;
  let x = 1;
  function progress() {
    if (cycle % 40 === 0) result += "\n";
    // the sprite is 3 pixels wide and X is the position of its middle
    result += Math.abs((cycle % 40) - x) <= 1 ? "#" : ".";
    cycle++;
  }
  for (let line of lines) {
    if (line === "noop") progress();
    else {
      // addx takes two cycles and changes X only after they end
      progress();
      progress();
      x += +line.split(" ").pop();
    }
  }
  return ocr(result);
}

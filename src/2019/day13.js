import { execute } from "./day09.js";

export function part1(input) {
  let output = [];
  let user = { input: [], output: x => output.push(x), base: 0 };
  let memory = input.split(",").map(Number);
  let ip = 0;

  while (memory[ip] % 100 !== 99) {
    ip = execute(memory, ip, user);
  }
  // every third output is a tile id
  return output.filter((x, i) => i % 3 === 2).filter(x => x === 2).length;
}

export function part2(input) {
  let output = [];
  let board = [];
  let score = 0;

  function move() {
    while (output.length) {
      let [x, y, id] = output.splice(0, 3);
      if (x === -1 && y === 0) {
        score = id;
      } else {
        board[y] = board[y] || [];
        board[y][x] = id;
      }
    }
    // the x position of the paddle and of the ball (-1 in all other rows)
    let paddle = Math.max(...board.map(row => row.indexOf(3)));
    let ball = Math.max(...board.map(row => row.indexOf(4)));
    // moving the paddle towards the ball makes it impossible to lose
    return Math.sign(ball - paddle);
  }

  let user = { input: move, output: x => output.push(x), base: 0 };
  let memory = input.split(",").map(Number);
  let ip = 0;
  memory[0] = 2;

  while (memory[ip] % 100 !== 99) {
    ip = execute(memory, ip, user);
  }
  move();

  return score;
}

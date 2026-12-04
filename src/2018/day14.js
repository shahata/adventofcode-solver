// keeps adding recipes to the scoreboard until `isDone(board)` says to stop
function cook(isDone) {
  let board = [3, 7];
  let [elf1, elf2] = [0, 1];
  while (!isDone(board)) {
    let sum = board[elf1] + board[elf2];
    if (sum >= 10) board.push(1); // two scores of 0-9 sum to at most 18
    board.push(sum % 10);
    elf1 = (elf1 + board[elf1] + 1) % board.length;
    elf2 = (elf2 + board[elf2] + 1) % board.length;
  }
  return board;
}

export function part1(input) {
  let count = +input;
  let board = cook(board => board.length >= count + 10);
  return board.slice(count, count + 10).join("");
}

export function part2(input) {
  let digits = input.split("").map(Number);
  let found;
  cook(board => {
    // a round adds one or two recipes, so the digits we look for
    // may end at the last recipe or at the one before it
    let last = board.length - digits.length;
    found = [last - 1, last].find(start =>
      digits.every((digit, i) => board[start + i] === digit),
    );
    return found !== undefined;
  });
  return found;
}

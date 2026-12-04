function parse(input) {
  let [numbers, ...boards] = input.split("\n\n");
  return {
    numbers: numbers.split(",").map(Number),
    boards: boards.map(board =>
      board.split("\n").map(row =>
        row
          .trim()
          .split(/\s+/)
          .map(n => ({ marked: false, number: +n })),
      ),
    ),
  };
}

function mark(board, number) {
  for (let row of board) {
    for (let slot of row) {
      if (slot.number === number) slot.marked = true;
    }
  }
}

function winner(board) {
  let winnerRow = board.some(row => row.every(slot => slot.marked));
  let winnerCol = board[0].some((s, i) => board.every(row => row[i].marked));
  return winnerRow || winnerCol;
}

function sumUnmarked(board) {
  let unmarked = board.flat().filter(slot => !slot.marked);
  return unmarked.reduce((sum, slot) => sum + slot.number, 0);
}

export function part1(input, win = true) {
  let { numbers, boards } = parse(input);
  for (let number of numbers) {
    for (let board of boards) {
      mark(board, number);
      if (winner(board)) {
        if (win || boards.length === 1) {
          return number * sumUnmarked(board);
        } else {
          // a board that won stops playing, until only the last one is left
          boards = boards.filter(b => b !== board);
        }
      }
    }
  }
}

export function part2(input) {
  return part1(input, false);
}

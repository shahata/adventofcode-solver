// north, east, south, west: turning right moves to the next one
const directions = [
  { y: 1, x: 0 },
  { y: 0, x: 1 },
  { y: -1, x: 0 },
  { y: 0, x: -1 },
];

function parse(input) {
  return input.split(", ").map(x => {
    let [, turn, count] = x.match(/^(R|L)(\d+)$/);
    return { turn: turn === "R" ? 1 : -1, count: +count };
  });
}

function distance({ x, y }) {
  return Math.abs(x) + Math.abs(y);
}

export function day(input) {
  let destination = parse(input).reduce(
    (state, next) => {
      let direction =
        (state.direction + next.turn + directions.length) % directions.length;
      // walk one block at a time, part 2 cares about every location on the way
      return new Array(next.count).fill().reduce(state => {
        let x = state.x + directions[direction].x;
        let y = state.y + directions[direction].y;
        if (state.history[`${x},${y}`]) {
          state.twice = state.twice || { x, y };
        } else {
          state.history[`${x},${y}`] = true;
        }
        return {
          direction,
          x,
          y,
          history: state.history,
          twice: state.twice,
        };
      }, state);
    },
    { direction: 0, x: 0, y: 0, history: { "0,0": true } },
  );
  destination.twice = destination.twice || { x: NaN, y: NaN };

  return {
    part1: distance(destination),
    part2: distance(destination.twice),
  };
}

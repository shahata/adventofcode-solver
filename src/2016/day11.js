import { combinations } from "combinatorial-generators";

function parse(input) {
  return {
    elevator: 0,
    floors: input.split("\n").map(x => ({
      generators: x.match(/[^\s]+(?=\s*generator)/g) || [],
      microchips: x.match(/[^\s]+(?=-compatible microchip)/g) || [],
    })),
  };
}

// all the ways to select between one and num items
function select(arr, num) {
  let selected = [];
  for (num = Math.min(num, arr.length); num > 0; num--) {
    selected = selected.concat([...combinations(arr, num)]);
  }
  return selected;
}

function applyMove({ elevator, floors }, diff, move) {
  return {
    elevator: elevator + diff,
    floors: floors.map((floor, i) => {
      if (i === elevator) {
        return {
          generators: floor.generators.filter(
            x => !move.generators.includes(x),
          ),
          microchips: floor.microchips.filter(
            x => !move.microchips.includes(x),
          ),
        };
      } else if (i === elevator + diff) {
        return {
          generators: floor.generators.concat(move.generators),
          microchips: floor.microchips.concat(move.microchips),
        };
      } else {
        return floor;
      }
    }),
  };
}

// a microchip is fried if its floor has generators, but not its own generator
function legal(state) {
  return state.floors.every(floor => {
    return (
      floor.generators.length === 0 ||
      floor.microchips.every(m => floor.generators.includes(m))
    );
  });
}

// the elevator takes one or two items. a generator can share it only with
// its own microchip: any other microchip that is safe on this floor has its
// generator here, and would be fried when leaving it behind.
function getMoves(state, diff) {
  let src = state.floors[state.elevator];
  let pairs = src.generators.filter(x => src.microchips.includes(x));
  return pairs
    .map(x => ({ generators: [x], microchips: [x] }))
    .concat(
      select(src.microchips, 2).map(x => ({ microchips: x, generators: [] })),
    )
    .concat(
      select(src.generators, 2).map(x => ({ generators: x, microchips: [] })),
    )
    .map(move => applyMove(state, diff, move))
    .filter(legal);
}

function isEmpty(floor) {
  return floor.generators.length + floor.microchips.length === 0;
}

function getNeighbors(state) {
  let neighbors = [];
  if (state.elevator < state.floors.length - 1) {
    neighbors = neighbors.concat(getMoves(state, 1));
  }
  // once all the floors below are empty there is no reason to go back down
  if (!state.floors.slice(0, state.elevator).every(isEmpty)) {
    neighbors = neighbors.concat(getMoves(state, -1));
  }
  return neighbors;
}

function done(state) {
  return state.floors.slice(0, -1).every(isEmpty);
}

// The names of the elements do not matter, swapping two elements gives a
// state which is just as far from the end. So a state is identified only by
// the floors of each generator and its microchip, regardless of the element.
// This is what makes the search fast, there are far fewer states to visit.
function stringify({ elevator, floors }) {
  return JSON.stringify({
    elevator,
    floors: floors.map((floor, i) => {
      return {
        generators: floor.generators
          .map(x => i - floors.findIndex(f => f.microchips.includes(x)))
          .sort(),
        microchips: floor.microchips
          .map(x => i - floors.findIndex(f => f.generators.includes(x)))
          .sort(),
      };
    }),
  });
}

// breadth first search, where every move of the elevator is one step
function solve(state) {
  let queue = [{ distance: 0, state }];
  let visited = new Set().add(stringify(state));
  for (let i = 0; i < queue.length; i++) {
    let { state, distance } = queue[i];
    for (let neighbor of getNeighbors(state)) {
      if (done(neighbor)) return distance + 1;
      let id = stringify(neighbor);
      if (!visited.has(id)) {
        visited.add(id);
        queue.push({ distance: distance + 1, state: neighbor });
      }
    }
  }
}

export function part1(input) {
  return solve(parse(input));
}

export function part2(input) {
  let state = parse(input);
  state.floors[0].generators.push("elerium", "dilithium");
  state.floors[0].microchips.push("elerium", "dilithium");
  return solve(state);
}

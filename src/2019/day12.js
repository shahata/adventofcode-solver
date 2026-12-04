import { lcm } from "../utils/divisors.js";

const axes = [0, 1, 2];

function parse(input) {
  return input
    .split("\n")
    .map(s => s.match(/<x=([^,]*), y=([^,]*), z=([^>]*)>/).map(Number))
    .map(([, x, y, z]) => ({
      position: [x, y, z],
      velocity: [0, 0, 0],
    }));
}

function step(moons) {
  moons.forEach(moon => {
    moons.forEach(other => {
      axes.forEach(axis => {
        let pull = Math.sign(other.position[axis] - moon.position[axis]);
        moon.velocity[axis] += pull;
      });
    });
  });
  moons.forEach(moon => {
    axes.forEach(axis => {
      moon.position[axis] += moon.velocity[axis];
    });
  });
}

function energy(values) {
  return values.map(x => Math.abs(x)).reduce((a, b) => a + b);
}

export function part1(input, steps = 1000) {
  let moons = parse(input);
  for (let i = 0; i < steps; i++) {
    step(moons);
  }
  return moons
    .map(moon => energy(moon.position) * energy(moon.velocity))
    .reduce((a, b) => a + b);
}

// the axes do not affect each other, so each axis repeats in a much shorter
// cycle of its own and the whole system repeats in the least common multiple
// of the three cycles. a step can also be calculated backwards, so the first
// state to repeat is always the initial one
export function part2(input) {
  let initial = parse(input);
  let moons = parse(input);
  let cycles = [0, 0, 0];
  for (let steps = 1; cycles.includes(0); steps++) {
    step(moons);
    axes.forEach(axis => {
      let repeats = moons.every((moon, i) => {
        return (
          moon.velocity[axis] === initial[i].velocity[axis] &&
          moon.position[axis] === initial[i].position[axis]
        );
      });
      if (repeats && cycles[axis] === 0) {
        cycles[axis] = steps;
      }
    });
  }
  return lcm(cycles);
}

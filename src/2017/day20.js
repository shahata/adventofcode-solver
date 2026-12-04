// position on one axis after t ticks. every tick the velocity grows by a and
// then the position grows by the velocity, so the position grows by
// (v + a) + (v + 2a) + ... + (v + ta) = t * v + a * t * (t + 1) / 2
function positionAfter(p, v, a, t) {
  return p + t * v + (a * t * (t + 1)) / 2;
}

export function particleAfter(particle, t) {
  let { i, p, v, a } = particle;
  let pAfter = p.map((x, i) => positionAfter(p[i], v[i], a[i], t));
  return { i, p: pAfter, v, a };
}

function byPosition(a, b) {
  return a.p[0] - b.p[0] || a.p[1] - b.p[1] || a.p[2] - b.p[2];
}

// once sorted by position, particles that collide are next to each other
function findCollisions(particles) {
  let collide = (a, b) => b && a.p.every((x, i) => x === b.p[i]);
  return particles
    .sort(byPosition)
    .filter((x, i, a) => collide(x, a[i - 1]) || collide(x, a[i + 1]));
}

function parse(input) {
  return input.split("\n").map((line, i) => {
    let numbers = line.match(/-?\d+/g).map(Number);
    return {
      i,
      p: numbers.slice(0, 3),
      v: numbers.slice(3, 6),
      a: numbers.slice(6, 9),
    };
  });
}

function closest(particles) {
  let distances = particles.map(
    x => Math.abs(x.p[0]) + Math.abs(x.p[1]) + Math.abs(x.p[2]),
  );
  let min = Math.min(...distances);
  return distances.indexOf(min);
}

function after(particles, t) {
  return particles.map(x => particleAfter(x, t));
}

// "in the long term" - assumes that after 1000 ticks the acceleration already
// outweighs any difference in the starting positions and velocities
export function part1(input) {
  let particles = after(parse(input), 1000);
  return closest(particles);
}

// assumes all the collisions happen in the first 1000 ticks. a particle that
// collided is deleted, which leaves a hole in the array that is then skipped
export function part2(input) {
  let particles = parse(input);
  for (let t = 0; t < 1000; t++) {
    let collisions = findCollisions(after(particles, t));
    collisions.forEach(x => delete particles[x.i]);
  }
  return particles.filter(x => x).length;
}

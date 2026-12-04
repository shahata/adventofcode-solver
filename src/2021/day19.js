// the 24 ways a scanner might be facing, as seen from another scanner
function rotate([x, y, z], orientation) {
  return [
    [x, y, z],
    [x, z, -y],
    [x, -y, -z],
    [x, -z, y],
    [y, x, -z],
    [y, z, x],
    [y, -x, z],
    [y, -z, -x],
    [z, x, y],
    [z, y, -x],
    [z, -x, -y],
    [z, -y, x],
    [-x, y, -z],
    [-x, z, y],
    [-x, -y, z],
    [-x, -z, -y],
    [-y, x, z],
    [-y, z, -x],
    [-y, -x, -z],
    [-y, -z, x],
    [-z, x, -y],
    [-z, y, x],
    [-z, -x, y],
    [-z, -y, -x],
  ][orientation];
}

// Tries to place a scanner relative to beacons whose position is known.
// If we guess the right orientation, then for every beacon both see, the
// difference between the known position and the position the scanner reports
// is the same: it is the position of the scanner. So we look for a difference
// that repeats for at least 12 pairs of beacons.
function match(known, scanner) {
  for (let index = 0; index < 24; index++) {
    let differences = new Map();
    let rotated = scanner.map(x => rotate(x, index));
    for (let a of known) {
      for (let b of rotated) {
        let p = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
        // a number is a much faster map key than a string (it is unique
        // because the differences are much smaller than 1e5)
        let key = (p[0] * 1e5 + p[1]) * 1e5 + p[2];
        let count = (differences.get(key) || 0) + 1;
        differences.set(key, count);
        if (count >= 12) {
          let abs = rotated.map(x => [x[0] + p[0], x[1] + p[1], x[2] + p[2]]);
          return { position: p, beacons: abs };
        }
      }
    }
  }
}

// The distances between every two beacons a scanner sees. They stay the same
// however the scanner is placed, so two scanners that see the same 12 beacons
// also share the 66 distances between those beacons. Checking that first is
// much cheaper than trying to match scanners that do not overlap.
function distances(beacons) {
  let result = [];
  beacons.forEach((a, i) => {
    for (let b of beacons.slice(i + 1)) {
      let [x, y, z] = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
      result.push(x * x + y * y + z * z);
    }
  });
  return result;
}

function mayOverlap(a, b) {
  let other = new Set(distances(b));
  return distances(a).filter(d => other.has(d)).length >= 66;
}

// Returns the position of each scanner and of the beacons it sees, all
// relative to scanner 0.
function solve(input) {
  let skip = [];
  let scanners = input
    .replaceAll(/^--.*\n/gm, "")
    .split("\n\n")
    .map(lines => lines.split("\n").map(c => c.split(",").map(Number)));
  let solution = [{ position: [0, 0, 0], beacons: scanners.shift() }];
  // every scanner we manage to place is then used to try and place the
  // scanners that are still missing (skip remembers pairs that did not match)
  while (scanners.length > 0) {
    for (let a of solution) {
      for (let b of scanners) {
        if (skip.find(x => x.a === a && x.b === b)) continue;
        let result = mayOverlap(a.beacons, b) && match(a.beacons, b);
        if (result) {
          scanners.splice(scanners.indexOf(b), 1);
          solution.push(result);
        } else {
          skip.push({ a, b });
        }
      }
    }
  }
  return solution;
}

export function part1(input) {
  let all = new Set();
  solve(input).forEach(x => x.beacons.forEach(x => all.add(x.join(","))));
  return all.size;
}

export function part2(input) {
  let distances = [];
  let scanners = solve(input);
  for (let { position: a } of scanners) {
    for (let { position: b } of scanners) {
      distances.push(a.reduce((sum, x, i) => sum + Math.abs(x - b[i]), 0));
    }
  }
  return Math.max(...distances);
}

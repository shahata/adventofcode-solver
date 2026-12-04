export function part1(input, days = 80) {
  let fish = input.split(",").map(Number);
  // fish with the same timer behave the same, so instead of tracking
  // each fish we count how many fish there are for every timer value
  let counts = {};
  for (let timer of fish) {
    counts[timer] = (counts[timer] || 0) + 1;
  }
  for (let i = 0; i < days; i++) {
    let next = {};
    for (let timer in counts) {
      if (timer === "0") {
        next[6] = (next[6] || 0) + counts[timer];
        next[8] = (next[8] || 0) + counts[timer];
      } else {
        next[+timer - 1] = (next[+timer - 1] || 0) + counts[timer];
      }
    }
    counts = next;
  }
  return Object.values(counts).reduce((a, b) => a + b, 0);
}

export function part2(input) {
  return part1(input, 256);
}

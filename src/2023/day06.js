// function solve(time, distance) {
//   let result = 0;
//   for (let i = 0; i <= time; i++) {
//     if ((time - i) * i > distance) result++;
//   }
//   return result;
// }

// holding the button for i ms gives a distance of (time - i) * i, which is
// symmetric: if i is the shortest hold that wins, time - i is the longest
function solve(time, distance) {
  // (time - i) * i < time * i, so anything below distance / time can't win
  for (let i = Math.floor(distance / time); i <= time; i++) {
    if ((time - i) * i > distance) {
      return time - i * 2 + 1;
    }
  }
}

export function part1(input) {
  let [time, distance] = input.split("\n");
  time = time.split(/\s+/).slice(1).map(Number);
  distance = distance.split(/\s+/).slice(1).map(Number);
  let races = time.map((time, i) => ({ time, distance: distance[i] }));
  let options = races.map(({ time, distance }) => solve(time, distance));
  return options.reduce((a, b) => a * b, 1);
}

export function part2(input) {
  let [time, distance] = input.replaceAll(" ", "").split("\n");
  time = +time.split(":")[1];
  distance = +distance.split(":")[1];
  return solve(time, distance);
}

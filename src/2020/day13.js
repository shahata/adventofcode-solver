export function part1(input) {
  let [timestamp, buses] = input.split("\n");
  timestamp = +timestamp;
  buses = buses
    .split(",")
    .filter(x => x !== "x")
    .map(Number);

  // first departure of each bus at or after the timestamp
  let next = buses.map(id => Math.ceil(timestamp / id) * id);
  let time = Math.min(...next);
  return (time - timestamp) * buses[next.indexOf(time)];
}

export function part2(input) {
  let buses = input
    .split("\n")
    .pop()
    .split(",")
    .map((x, i) => ({ id: +x, offset: i }))
    .filter(({ id }) => !isNaN(id));

  // add the buses one by one: once a timestamp works for some buses, it
  // works again every `step` minutes (the product of their ids), so we only
  // need to check those timestamps to find one that works for the next bus
  let result = 0;
  let step = 1;
  buses.forEach(({ id, offset }) => {
    while ((result + offset) % id !== 0) {
      result += step;
    }
    step *= id; //assumes bus numbers do not have common divisors
  });
  return result;
}

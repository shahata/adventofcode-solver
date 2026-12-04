// minutes to walk from one valve to every other valve
function distances(valves, from) {
  let result = { [from]: 0 };
  let queue = [from];
  for (let id of queue) {
    for (let next of valves[id].destination) {
      if (result[next] === undefined) {
        result[next] = result[id] + 1;
        queue.push(next);
      }
    }
  }
  return result;
}

function parse(input) {
  let valves = {};
  input.split("\n").forEach(line => {
    let [, id, rate, destination] = line.match(
      /^Valve ([^\s]+) has flow rate=(\d+); tunnels? leads? to valves? (.+)$/,
    );
    valves[id] = { id, rate: +rate, destination: destination.split(", ") };
  });
  // valves with no flow are never worth opening, they only matter as distance
  let useful = Object.values(valves).filter(valve => valve.rate > 0);
  let start = distances(valves, "AA");
  return {
    rates: useful.map(valve => valve.rate),
    fromStart: useful.map(valve => start[valve.id]),
    between: useful.map(a => {
      let d = distances(valves, a.id);
      return useful.map(b => d[b.id]);
    }),
  };
}

// best[mask] is the most pressure released by opening exactly the valves in
// mask (one bit per useful valve)
function bestPerSet({ rates, fromStart, between }, time) {
  let best = new Int32Array(1 << rates.length);
  function visit(current, open, remaining, pressure) {
    if (pressure > best[open]) best[open] = pressure;
    for (let next = 0; next < rates.length; next++) {
      if (open & (1 << next)) continue;
      let left = remaining - between[current][next] - 1;
      if (left <= 0) continue;
      visit(next, open | (1 << next), left, pressure + rates[next] * left);
    }
  }
  for (let first = 0; first < rates.length; first++) {
    let left = time - fromStart[first] - 1;
    if (left > 0) visit(first, 1 << first, left, rates[first] * left);
  }
  return best;
}

export function part1(input) {
  return Math.max(...bestPerSet(parse(input), 30));
}

export function part2(input) {
  let best = bestPerSet(parse(input), 26);
  // make best[mask] the most pressure using any subset of the valves in mask
  for (let bit = 1; bit < best.length; bit <<= 1) {
    for (let mask = 0; mask < best.length; mask++) {
      if (mask & bit && best[mask ^ bit] > best[mask]) {
        best[mask] = best[mask ^ bit];
      }
    }
  }
  // the elephant gets whatever valves the human leaves alone
  let all = best.length - 1;
  let max = 0;
  for (let human = 0; human < best.length; human++) {
    max = Math.max(max, best[human] + best[all ^ human]);
  }
  return max;
}

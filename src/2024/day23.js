// Adds one more computer to each network (computers that are all connected
// to each other), in every possible way. The computers in a network are kept
// sorted and we only add computers that come after all of them, this way
// each network is found only once and not once per order of its computers.
function addOneToNetworks(networks, map) {
  return networks.flatMap(computers => {
    let candidates = computers.map(c => map.get(c));
    let additions = candidates.reduce((a, b) => a.intersection(b));
    return [...additions].map(add => [...computers, add]);
  });
}

// map holds for each computer the connected computers that sort after it
function parse(input) {
  let networks = input.split("\n").map(line => line.split("-").sort());
  let map = new Map();
  networks.forEach(pair => {
    map.set(pair[0], (map.get(pair[0]) || new Set()).add(pair[1]));
    map.set(pair[1], map.get(pair[1]) || new Set());
  });
  return { networks, map };
}

export function part1(input) {
  let { networks, map } = parse(input);
  networks = addOneToNetworks(networks, map);
  networks = networks.filter(c => c.some(x => x.startsWith("t")));
  return networks.length;
}

export function part2(input) {
  let { networks, map } = parse(input);
  // grow the networks until only the largest one is left
  while (networks.length > 1) networks = addOneToNetworks(networks, map);
  return networks[0].join(",");
}

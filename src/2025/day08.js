function parse(input) {
  // every junction box starts as a circuit of its own
  let junctions = input.split("\n").map((line, circuit) => {
    let [x, y, z] = line.split(",").map(Number);
    return { x, y, z, circuit };
  });
  let pairs = [];
  for (let i = 0; i < junctions.length; i++) {
    for (let j = i + 1; j < junctions.length; j++) {
      let a = junctions[i];
      let b = junctions[j];
      // squared distance sorts the same as distance, no need for the root
      let dist = (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2;
      pairs.push({ a, b, dist });
    }
  }
  return { junctions, pairs: pairs.sort((p1, p2) => p1.dist - p2.dist) };
}

// Returns true if the pair joined two separate circuits into one
function connectPair({ a, b }, junctions) {
  if (a.circuit === b.circuit) return false;
  let absorbed = b.circuit;
  for (let junction of junctions) {
    if (junction.circuit === absorbed) junction.circuit = a.circuit;
  }
  return true;
}

function circuitSizes(junctions) {
  let circuits = Map.groupBy(junctions, junction => junction.circuit);
  let sizes = [...circuits.values()].map(circuit => circuit.length);
  return sizes.sort((a, b) => b - a);
}

export function part1(input, times = 1000) {
  let { junctions, pairs } = parse(input);
  for (let i = 0; i < times; i++) connectPair(pairs[i], junctions);
  return circuitSizes(junctions)
    .slice(0, 3)
    .reduce((a, b) => a * b, 1);
}

export function part2(input) {
  let { junctions, pairs } = parse(input);
  let circuits = junctions.length;
  for (let pair of pairs) {
    if (connectPair(pair, junctions)) circuits--;
    if (circuits === 1) return pair.a.x * pair.b.x;
  }
}

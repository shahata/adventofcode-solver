// a signal is 16 bit, so results are wrapped into 0-65535 (NOT is negative)
const ops = {
  AND: (p1, p2) => (2 ** 16 + (p1 & p2)) % 2 ** 16,
  OR: (p1, p2) => (2 ** 16 + (p1 | p2)) % 2 ** 16,
  NOT: (p1, p2) => (2 ** 16 + ~p2) % 2 ** 16,
  LSHIFT: (p1, p2) => (2 ** 16 + (p1 << p2)) % 2 ** 16,
  RSHIFT: (p1, p2) => (2 ** 16 + (p1 >> p2)) % 2 ** 16,
  // no gate, a value or a wire connected directly (123 -> x, lx -> a)
  undefined: p1 => (2 ** 16 + p1) % 2 ** 16,
};

// an input of a gate is either a wire or a specific value
function getter(id) {
  return id && id.match(/^[a-z]+$/) ? circuit => circuit[id]() : () => +id;
}

// every wire is a function which calculates its signal from its inputs when
// first called, and then remembers it, since many gates share the same wires
function makeCircuit(input) {
  return input
    .map(x =>
      x.match(/^(?:(\w+) )?(?:(AND|OR|NOT|LSHIFT|RSHIFT) (\w+) )?-> (\w+)$/),
    )
    .map(x => ({
      op: ops[`${x[2]}`],
      p1: getter(x[1]),
      p2: getter(x[3]),
      result: x[4],
    }))
    .reduce((circuit, gate) => {
      circuit[gate.result] = () => {
        let memo = gate.op(gate.p1(circuit), gate.p2(circuit));
        circuit[gate.result] = () => memo;
        return memo;
      };
      return circuit;
    }, {});
}

export function part1(input) {
  return makeCircuit(input.split("\n")).a();
}

export function part2(input) {
  // the added line replaces the original source of wire b
  return makeCircuit(input.split("\n").concat(`${part1(input)} -> b`)).a();
}

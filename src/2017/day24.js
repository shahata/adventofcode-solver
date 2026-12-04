function parse(input) {
  return input.split("\n").map(x => x.split("/").map(n => +n));
}

// tries every possible bridge by extending the current one with each unused
// component that fits its open port, returns the best according to `compare`
function solve(components, compare) {
  let max = { length: 0, strength: 0 };
  let used = new Set();
  let byPort = {};
  for (let component of components) {
    for (let port of new Set(component)) (byPort[port] ??= []).push(component);
  }

  function build(port, current) {
    max = compare(current, max) ? current : max;
    for (let component of byPort[port] ?? []) {
      let [a, b] = component;
      if (!used.has(component)) {
        used.add(component);
        build(a === port ? b : a, {
          length: current.length + 1,
          strength: current.strength + a + b,
        });
        used.delete(component);
      }
    }
  }

  build(0, max);
  return max.strength;
}

export function part1(input) {
  let components = parse(input);
  return solve(components, (current, max) => current.strength > max.strength);
}

export function part2(input) {
  let components = parse(input);
  return solve(components, (current, max) => {
    return (
      current.length > max.length ||
      (current.length === max.length && current.strength > max.strength)
    );
  });
}

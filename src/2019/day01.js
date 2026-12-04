function fuelFor(mass) {
  return Math.floor(mass / 3) - 2;
}

// the fuel for a module, plus the fuel needed to carry that fuel, and so on
function totalFuelFor(mass) {
  let total = 0;
  let fuel = fuelFor(mass);
  while (fuel > 0) {
    total += fuel;
    fuel = fuelFor(fuel);
  }
  return total;
}

export function part1(input) {
  return input
    .split("\n")
    .map(mass => fuelFor(+mass))
    .reduce((a, b) => a + b);
}

export function part2(input) {
  return input
    .split("\n")
    .map(mass => totalFuelFor(+mass))
    .reduce((a, b) => a + b);
}

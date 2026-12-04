// Deliver the presents of all elves and find the first house that got enough.
// House number target / presentsPerElf gets enough presents just from the elf
// with the same number, so there is no need to look at houses beyond it.
function firstHouse(target, presentsPerElf, maxVisits = Infinity) {
  let limit = Math.ceil(target / presentsPerElf);
  let presents = new Uint32Array(limit + 1);
  for (let elf = 1; elf <= limit; elf++) {
    let last = Math.min(limit, elf * maxVisits);
    for (let house = elf; house <= last; house += elf) {
      presents[house] += elf * presentsPerElf;
    }
  }
  return presents.findIndex(x => x >= target);
}

export function day(input, part1Only = false) {
  input = +input;
  let part1 = firstHouse(input, 10);
  let part2 = part1Only ? undefined : firstHouse(input, 11, 50);
  return { part1, part2 };
}

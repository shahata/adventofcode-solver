function parse(input) {
  let [seeds, ...maps] = input.split("\n\n");
  seeds = seeds.split(": ")[1].split(" ").map(Number);
  maps = maps.map(m =>
    m
      .split("\n")
      .slice(1)
      .map(r => r.split(" ").map(Number)),
  );
  return { seeds, maps };
}

// every line of a map is [destination start, source start, length]
function translate(map, seed) {
  let next = map.find(x => seed >= x[1] && seed < x[1] + x[2]);
  return { seed: next ? next[0] + (seed - next[1]) : seed, next };
}

export function part1(input) {
  let { seeds, maps } = parse(input);
  for (let map of maps) {
    seeds = seeds.map(seed => translate(map, seed).seed);
  }
  return Math.min(...seeds);
}

export function part2(input) {
  let { seeds, maps } = parse(input);
  let seeds2 = [];
  for (let i = 0; i < seeds.length; i += 2) {
    seeds2.push({ start: seeds[i], length: seeds[i + 1] });
  }
  // there are too many seeds to translate one by one, instead we translate
  // whole ranges, splitting a range wherever the translation changes
  for (let map of maps) {
    seeds2 = seeds2.flatMap(range => {
      let result = [];
      while (range.length > 0) {
        let { seed, next } = translate(map, range.start);
        // how many numbers from here on are translated the same way: up to
        // the end of this mapped range, or up to the start of the next one
        let starts = map.map(x => x[1]).filter(x => x > range.start);
        let remaining = next
          ? next[2] - (range.start - next[1])
          : Math.min(...starts) - range.start;
        let length = Math.min(range.length, remaining);
        result.push({ start: seed, length });
        range.start += length;
        range.length -= length;
      }
      return result;
    });
  }
  return Math.min(...seeds2.map(x => x.start));
}

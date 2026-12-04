function parse(input) {
  return input.split("\n").map(line => {
    let [target, value] = line.split(" = ");
    if (target === "mask") {
      return { mask: value };
    }
    return { address: +target.match(/\d+/)[0], value: +value };
  });
}

// the number written in the mask when every X is replaced with the given bit.
// values are 36 bits wide, but bitwise operators on js numbers only keep 32
// bits, so all the bit manipulation is done with BigInt
function toBits(mask, bit) {
  return BigInt(`0b${mask.replaceAll("X", bit)}`);
}

function sum(memory) {
  return [...memory.values()].reduce((a, b) => a + b, 0);
}

export function part1(input) {
  let memory = new Map();
  let orMask, andMask;
  parse(input).forEach(({ mask, address, value }) => {
    if (mask) {
      orMask = toBits(mask, "0"); // forces the 1 bits of the mask
      andMask = toBits(mask, "1"); // forces the 0 bits of the mask
    } else {
      memory.set(address, Number((BigInt(value) | orMask) & andMask));
    }
  });
  return sum(memory);
}

export function part2(input) {
  let memory = new Map();
  let masks;
  parse(input).forEach(({ mask, address, value }) => {
    if (mask) {
      let floating = [...mask.matchAll("X")].map(m => 35n - BigInt(m.index));
      let orMask = toBits(mask, "0");
      // a pair of masks for every combination of values the floating bits can
      // take: the floating bits that are 1 in the combination are added to
      // orMask and the ones that are 0 are collected in andMask
      masks = new Array(2 ** floating.length)
        .fill({ orMask, andMask: 0n })
        .map((x, i) => {
          return floating.reduce(({ orMask, andMask }, position, bit) => {
            if ((i >> bit) & 1) {
              return { orMask: orMask | (1n << position), andMask };
            } else {
              return { orMask, andMask: andMask | (1n << position) };
            }
          }, x);
        });
    } else {
      address = BigInt(address);
      masks.forEach(x => memory.set((address | x.orMask) & ~x.andMask, value));
    }
  });
  return sum(memory);
}

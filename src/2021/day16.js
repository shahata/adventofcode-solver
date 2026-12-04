// the transmission is an array of bits, reading removes them from its start
let readRaw = (bits, length) => bits.splice(0, length);
let toNumber = bits => parseInt(bits.join(""), 2);
let readNumber = (bits, length) => toNumber(readRaw(bits, length));

// Reads one packet (including all of its sub-packets) and returns its value,
// or the sum of all the version numbers in it when sumOfVersions is set.
function calculate(bits, sumOfVersions = false) {
  let version = readNumber(bits, 3);
  let typeId = readNumber(bits, 3);
  if (typeId === 4) {
    // literal value: groups of 5 bits, the first bit says if there are more
    let haveMore = 1;
    let number = [];
    while (haveMore === 1) {
      haveMore = readNumber(bits, 1);
      number = number.concat(readRaw(bits, 4));
    }
    return sumOfVersions ? version : toNumber(number);
  } else {
    let lengthTypeId = readNumber(bits, 1);
    let subPackets = [];
    if (lengthTypeId === 1) {
      let numberOfPackets = readNumber(bits, 11);
      for (let i = 0; i < numberOfPackets; i++) {
        subPackets.push(calculate(bits, sumOfVersions));
      }
    } else {
      let lengthOfPackets = readNumber(bits, 15);
      let targetLength = bits.length - lengthOfPackets;
      while (bits.length !== targetLength) {
        subPackets.push(calculate(bits, sumOfVersions));
      }
    }
    if (sumOfVersions) return version + subPackets.reduce((a, b) => a + b, 0);
    switch (typeId) {
      case 0:
        return subPackets.reduce((a, b) => a + b, 0);
      case 1:
        return subPackets.reduce((a, b) => a * b, 1);
      case 2:
        return Math.min(...subPackets);
      case 3:
        return Math.max(...subPackets);
      case 5:
        return subPackets[0] > subPackets[1] ? 1 : 0;
      case 6:
        return subPackets[0] < subPackets[1] ? 1 : 0;
      case 7:
        return subPackets[0] === subPackets[1] ? 1 : 0;
    }
  }
}

function parse(input) {
  return input
    .split("")
    .flatMap(hex => parseInt(hex, 16).toString(2).padStart(4, "0").split(""));
}

export function part1(input) {
  return calculate(parse(input), true);
}

export function part2(input) {
  return calculate(parse(input));
}

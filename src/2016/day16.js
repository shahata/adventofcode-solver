// Fills the disk using the dragon curve: every step appends a "0" and then
// a reversed and flipped copy of the data we have so far
function generate(input, size) {
  let data = new Uint8Array(size);
  let length = input.length;
  for (let i = 0; i < length; i++) data[i] = +input[i];
  while (length < size) {
    data[length] = 0;
    for (let i = 0; i < length && length + 1 + i < size; i++) {
      data[length + 1 + i] = 1 - data[length - 1 - i];
    }
    length = length * 2 + 1;
  }
  return data;
}

// Every round replaces each pair with a single bit. This is done in place,
// as the result of a pair is never written after the place it was read from
function checksum(data) {
  let length = data.length;
  while (length % 2 === 0) {
    length /= 2;
    for (let i = 0; i < length; i++) {
      data[i] = data[i * 2] === data[i * 2 + 1] ? 1 : 0;
    }
  }
  return data.subarray(0, length).join("");
}

export function part1(input, size = 272) {
  return checksum(generate(input, size));
}

export function part2(input, size = 35651584) {
  return checksum(generate(input, size));
}

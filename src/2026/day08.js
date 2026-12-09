function charAt(seed, p) {
  let L = seed.length;
  while (p >= L) {
    let q = p - L;
    let i = Math.floor((1 + Math.sqrt(1 + 8 * q)) / 2);
    while ((i * (i - 1)) / 2 > q) i--;
    while ((i * (i + 1)) / 2 <= q) i++;
    let k = q - (i * (i - 1)) / 2;
    p = 2 * i - 2 - k;
  }
  return seed[p];
}

export function part1(input, add = 0) {
  let [seed, start, length] = input
    .split("\n")
    .map(line => line.split(": ")[1]);
  start = +start + add;
  let password = "";
  for (let j = 0; j < +length; j++) password += charAt(seed, start - 1 + j);
  return password;
}

export function part2(input) {
  return part1(input, 100000000000000);
}

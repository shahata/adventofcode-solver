import { md5Prefix } from "../utils/md5.js";

// the sixth and seventh hex digits of every hash that starts with 00000
function* hashes(input) {
  for (let index = 0; ; index++) {
    let hash = md5Prefix(input + index); // first 8 hex digits, as a number
    if (hash <= 0xfff) yield { sixth: hash >> 8, seventh: (hash >> 4) & 15 };
  }
}

export function part1(input) {
  let password = "";
  for (let { sixth } of hashes(input)) {
    password += sixth.toString(16);
    if (password.length === 8) return password;
  }
}

export function part2(input) {
  let password = [];
  let found = 0;
  for (let { sixth, seventh } of hashes(input)) {
    // the sixth digit is a position, only the first hit for it counts
    if (sixth <= 7 && !password[sixth]) {
      password[sixth] = seventh.toString(16);
      if (++found === 8) return password.join("");
    }
  }
}

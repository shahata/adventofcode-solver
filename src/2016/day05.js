import { md5Prefix } from "../utils/md5.js";

export function day(input) {
  let hash,
    count = 0;
  let password1 = "";
  let password2 = [];
  let index = -1;
  while (count < 8) {
    do {
      index++;
      hash = md5Prefix(input + index);
    } while (hash > 0xfff); // starts with 00000

    let i = hash >> 8;
    password1 += i.toString(16);
    if (i <= 7 && !password2[i]) {
      password2[i] = ((hash >> 4) & 15).toString(16);
      count++;
    }
  }

  return {
    part1: password1.slice(0, 8),
    part2: password2.join(""),
  };
}

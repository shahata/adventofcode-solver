import { md5Prefix } from "../utils/md5.js";

export function day(input) {
  let password1 = "";
  let password2 = [];
  let found = 0;
  let index = -1;
  while (found < 8) {
    let hash;
    do {
      index++;
      hash = md5Prefix(input + index); // first 8 hex digits, as a number
    } while (hash > 0xfff); // until it starts with 00000

    let sixth = hash >> 8;
    let seventh = (hash >> 4) & 15;
    password1 += sixth.toString(16);
    // in part 2 the sixth digit is a position, only the first hit for it counts
    if (sixth <= 7 && !password2[sixth]) {
      password2[sixth] = seventh.toString(16);
      found++;
    }
  }

  // part 2 always needs at least 8 hashes, so part 1 is ready as well
  return {
    part1: password1.slice(0, 8),
    part2: password2.join(""),
  };
}

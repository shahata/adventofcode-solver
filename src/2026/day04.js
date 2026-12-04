function check(chunks, i) {
  for (let j = 0; j < i; j++) {
    let arr = chunks.map(chunk => chunk[j] || "?").filter(c => c !== "?");
    if (arr.some(c => c !== arr[0])) return false;
  }
  return true;
}

export function part1(input) {
  let lines = input.split("\n");
  let result = 0;
  for (let line of lines) {
    for (let i = 1; i <= line.length; i++) {
      const chunks = line.match(new RegExp(`.{1,${i}}`, "g")) || []; //?
      if (check(chunks, i)) {
        result += i;
        break;
      }
    }
  }
  return result;
}

export function part2(input) {
  return part1(input.split("\n").join(""));
}

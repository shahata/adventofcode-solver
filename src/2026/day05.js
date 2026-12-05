let dict = {
  add: n => curr => curr * 10 + n,
  mul: n => curr => curr * n,
  div: n => curr => Math.floor(curr / n),
  subs: (a, b) => curr => +curr.toString().replaceAll(a, b),
  oct: () => curr => parseInt(curr.toString(8)),
  bksp: () => curr => Math.floor(curr / 10),
};

function fn(key) {
  key = key.replaceAll(/\[|\]/g, "");
  if (!isNaN(Number(key))) return dict.add(Number(key));
  if (key.startsWith("*")) return dict.mul(Number(key.slice(1)));
  if (key.startsWith("/")) return dict.div(Number(key.slice(1)));
  if (key.includes("->")) return dict.subs(...key.split("->"));
  return dict[key]();
}

export function part1(input, limit = 3) {
  let buttons = input.split(" ").map(key => fn(key));
  let numbers = new Set([0]);
  for (let i = 1; i <= limit; i++) {
    let done = true;
    for (let curr of [...numbers.keys()]) {
      for (let key of buttons) {
        let result = key(curr);
        result = result > 9999 ? curr : result;
        if (!numbers.has(result)) done = false;
        numbers.add(result);
      }
    }
    if (done) break;
  }
  return [...numbers.keys()].reduce((a, b) => a + b, 0);
}

export function part2(input) {
  return part1(input, Infinity);
}

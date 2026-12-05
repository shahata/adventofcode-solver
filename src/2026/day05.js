let buttons = {
  add: n => curr => curr * 10 + n,
  mul: n => curr => curr * n,
  div: n => curr => Math.floor(curr / n),
  subs: (a, b) => curr => +curr.toString().replaceAll(a, b),
  oct: () => curr => parseInt(curr.toString(8)),
  bksp: () => curr => Math.floor(curr / 10),
};

function parseButton(key) {
  key = key.replaceAll(/\[|\]/g, "");
  if (!isNaN(Number(key))) return buttons.add(Number(key));
  if (key.startsWith("*")) return buttons.mul(Number(key.slice(1)));
  if (key.startsWith("/")) return buttons.div(Number(key.slice(1)));
  if (key.includes("->")) return buttons.subs(...key.split("->"));
  return buttons[key]();
}

export function part1(input, presses = 3) {
  let keys = input.split(" ").map(parseButton);
  let seen = new Set([0]);
  let frontier = [0];
  for (let i = 0; i < presses && frontier.length > 0; i++) {
    let next = [];
    for (let curr of frontier) {
      for (let key of keys) {
        let result = key(curr);
        // the screen fits four digits, a press that overflows it does nothing
        // (part 1 never gets there in three presses)
        if (result > 9999 || seen.has(result)) continue;
        seen.add(result);
        next.push(result);
      }
    }
    frontier = next;
  }
  return [...seen].reduce((a, b) => a + b, 0);
}

export function part2(input) {
  return part1(input, Infinity);
}

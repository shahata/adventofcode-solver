function hash(word) {
  let value = 0;
  for (let i = 0; i < word.length; i++) {
    value += word.charCodeAt(i);
    value *= 17;
    value %= 256;
  }
  return value;
}

export function part1(input) {
  let words = input.split(",");
  return words.map(hash).reduce((sum, value) => sum + value, 0);
}

export function part2(input) {
  let operations = input.split(",").map(x => {
    let [label, focal] = x.split(/[-=]/);
    return focal ? { op: "=", label, focal: +focal } : { op: "-", label };
  });
  let boxes = new Array(256).fill().map(() => []);
  for (let operation of operations) {
    let box = boxes[hash(operation.label)];
    let i = box.findIndex(lens => lens.label === operation.label);
    if (operation.op === "-") {
      if (i !== -1) box.splice(i, 1);
    } else {
      if (i === -1) box.push(operation);
      else box[i] = operation;
    }
  }
  return boxes
    .flatMap((box, i) => box.map(({ focal }, j) => (i + 1) * (j + 1) * focal))
    .reduce((sum, power) => sum + power, 0);
}

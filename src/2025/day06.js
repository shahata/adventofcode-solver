const operations = {
  "+": numbers => numbers.reduce((a, b) => a + b, 0),
  "*": numbers => numbers.reduce((a, b) => a * b, 1),
};

export function part1(input) {
  let rows = input.split("\n").map(line => line.trim().split(/\s+/));
  let operators = rows.pop();
  let sum = 0;
  for (let i = 0; i < operators.length; i++) {
    let numbers = rows.map(row => +row[i]);
    sum += operations[operators[i]](numbers);
  }
  return sum;
}

export function part2(input) {
  let lines = input.split("\n");
  let operators = lines.pop();
  let numbers = [];
  let sum = 0;
  let operation;
  // Every column of digits is one number (read top to bottom) and a blank
  // column ends the problem. The operator sits below the problem's first
  // column. Going one column past the end closes the last problem.
  for (let i = 0; i <= lines[0].length; i++) {
    let digits = lines.map(line => line[i]).join("");
    digits = digits.trim();
    operation = operations[operators[i]] || operation;
    if (digits) numbers.push(+digits);
    else sum += operation(numbers.splice(0));
  }
  return sum;
}

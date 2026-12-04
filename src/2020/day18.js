// calculates a formula with no parentheses from left to right
function simple(formula) {
  let result = 0;
  let operation = "+";
  formula.split(" ").forEach(x => {
    if (x === "+" || x === "*") {
      operation = x;
    } else if (operation === "+") {
      result += +x;
    } else if (operation === "*") {
      result *= +x;
    }
  });
  return result;
}

// keeps replacing the innermost parentheses with their result. when addition
// has precedence, every run of additions is replaced with its sum as well, so
// by the time anything is multiplied the additions around it are already done
function solve(formula, precedence) {
  while (
    formula.includes("(") ||
    (precedence && formula.includes("+") && formula.includes("*"))
  ) {
    if (precedence) {
      formula = formula.replace(/(\d+ \+ )+\d+/g, x => simple(x));
    }
    formula = formula.replace(/\(([^()]*)\)/g, (a, x) => simple(x));
  }
  return simple(formula);
}

export function part1(input) {
  let formulas = input.split("\n");
  return formulas.map(x => solve(x)).reduce((a, b) => a + b);
}

export function part2(input) {
  let formulas = input.split("\n");
  return formulas.map(x => solve(x, true)).reduce((a, b) => a + b);
}

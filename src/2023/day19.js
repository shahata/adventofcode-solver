function run(part, workflows, name = "in") {
  if (name === "A") return true;
  if (name === "R") return false;
  for (let { key, operator, value, result } of workflows[name]) {
    if (
      !operator ||
      (operator === "<" && part[key] < value) ||
      (operator === ">" && part[key] > value)
    )
      return run(part, workflows, result);
  }
}

// same as run, but for all the parts in the given ranges at once: the parts
// that match a rule move on to its result, the rest continue to the next rule
function run2(ranges, workflows, name = "in") {
  let count = 0;
  if (name === "A") {
    let sizes = Object.values(ranges).map(r => Math.max(r.max - r.min + 1, 0));
    return sizes.reduce((a, b) => a * b, 1);
  }
  if (name === "R") return 0;
  for (let { key, operator, value, result } of workflows[name]) {
    let next = JSON.parse(JSON.stringify(ranges));
    if (operator === "<") {
      next[key].max = Math.min(next[key].max, value - 1);
      ranges[key].min = Math.max(ranges[key].min, value);
    }
    if (operator === ">") {
      next[key].min = Math.max(next[key].min, value + 1);
      ranges[key].max = Math.min(ranges[key].max, value);
    }
    count += run2(next, workflows, result);
  }
  return count;
}

function parse(input) {
  let [workflows, parts] = input.split("\n\n").map(s => s.split("\n"));
  workflows = workflows.map(workflow => {
    let [, name, rules] = workflow.match(/^(.*)\{(.*)\}$/);
    rules = rules.split(",").map(rule => {
      // the last rule of a workflow has no condition, only a result
      if (!rule.includes(":")) return { result: rule };
      let [, key, operator, value, result] = rule.match(/^(.)([<>])(.*):(.*)$/);
      return { key, operator, value: +value, result };
    });
    return [name, rules];
  });
  parts = parts.map(part => JSON.parse(part.replaceAll(/(.)=/g, '"$1":')));
  return { workflows: Object.fromEntries(workflows), parts };
}

export function part1(input) {
  let { workflows, parts } = parse(input);
  parts = parts.filter(part => run(part, workflows));
  parts = parts.map(part => Object.values(part).reduce((a, b) => a + b, 0));
  return parts.reduce((a, b) => a + b, 0);
}

export function part2(input) {
  let { workflows } = parse(input);
  let range = { min: 1, max: 4000 };
  let ranges = "xmas".split("").map(key => [key, { ...range }]);
  return run2(Object.fromEntries(ranges), workflows);
}

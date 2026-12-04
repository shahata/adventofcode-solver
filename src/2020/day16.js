function parse(input) {
  let [rules, ticket, nearby] = input.split("\n\n");
  let parseTicket = line => line.split(",").map(Number);
  return {
    rules: rules
      .split("\n")
      .map(x => x.match(/^(.*): (\d+)-(\d+) or (\d+)-(\d+)$/))
      .map(([, field, a, b, c, d]) => ({ field, a: +a, b: +b, c: +c, d: +d })),
    ticket: parseTicket(ticket.split("\n")[1]),
    nearby: nearby.split("\n").slice(1).map(parseTicket),
  };
}

let valid = (n, rule) =>
  (n >= rule.a && n <= rule.b) || (n >= rule.c && n <= rule.d);

let validForAny = (n, rules) => rules.some(rule => valid(n, rule));

export function part1(input) {
  let { rules, nearby } = parse(input);
  return nearby
    .flat()
    .filter(n => !validForAny(n, rules))
    .reduce((a, b) => a + b, 0);
}

export function part2(input) {
  let { rules, ticket, nearby } = parse(input);
  let tickets = nearby
    .filter(ticket => ticket.every(n => validForAny(n, rules)))
    .concat([ticket]);

  // a rule usually fits several positions, so keep assigning the rules that
  // have only one fitting position left until all positions are taken
  let remaining = ticket.map((x, i) => i);
  while (remaining.length > 0) {
    rules
      .filter(rule => rule.position === undefined)
      .forEach(rule => {
        let fitting = remaining.filter(i =>
          tickets.every(t => valid(t[i], rule)),
        );
        if (fitting.length === 1) {
          rule.position = fitting[0];
          remaining = remaining.filter(i => i !== rule.position);
        }
      });
  }

  return rules
    .filter(rule => rule.field.startsWith("departure"))
    .reduce((mul, rule) => mul * ticket[rule.position], 1);
}

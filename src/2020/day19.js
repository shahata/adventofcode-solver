// builds a regular expression that matches rule 0
function parse(rules) {
  let map = new Map();
  rules.forEach(x => {
    let [id, str] = x.split(": ");
    map.set(id, str);
  });
  // keep replacing every rule number with the rule itself (in parentheses)
  // until no numbers are left. numbers followed by } are skipped since those
  // are the repeat counts that part 2 adds and not rule numbers.
  // the group is non-capturing, which makes the regular expression much faster
  let pattern = map.get("0");
  while (pattern.match(/\d+(?![\d}])/)) {
    pattern = pattern.replace(/\d+(?![\d}])/g, x => `(?:${map.get(x)})`);
  }
  pattern = pattern.replace(/\(\?:"([^"]*)"\)/g, "$1").replace(/[\s"]/g, "");
  return new RegExp(`^${pattern}$`);
}

export function part1(input) {
  let [rules, messages] = input.split("\n\n").map(x => x.split("\n"));
  let pattern = parse(rules);
  return messages.filter(message => message.match(pattern)).length;
}

export function part2(input) {
  // the new rule `8: 42 | 42 8` means rule 42 one or more times.
  // the new rule `11: 42 31 | 42 11 31` means rule 42 n times followed by
  // rule 31 n times, which a regular expression can't express for any n, so
  // we list the options up to n = 10. that is plenty for the messages we get,
  // since rules 42 and 31 each match several characters
  let rule = new Array(10).fill().map((x, i) => `42{${i + 1}} 31{${i + 1}}`);
  input = input
    .replace(/^8: 42$/m, "8: 42+")
    .replace(/^11: 42 31$/m, `11: ${rule.join("|")}`);
  return part1(input);
}

function solve(input, validations) {
  let passports = input.split("\n\n").map(passport => {
    return Object.fromEntries(passport.split(/\s+/).map(f => f.split(":")));
  });
  return passports.filter(passport => {
    return Object.keys(validations).every(key =>
      validations[key](passport[key]),
    );
  }).length;
}

function between(n, min, max) {
  return +n >= min && +n <= max;
}

export function part1(input) {
  let validations = {
    byr: n => !!n,
    iyr: n => !!n,
    eyr: n => !!n,
    hgt: n => !!n,
    hcl: n => !!n,
    ecl: n => !!n,
    pid: n => !!n,
  };
  return solve(input, validations);
}

export function part2(input) {
  let validations = {
    byr: n => n && n.length === 4 && between(n, 1920, 2002),
    iyr: n => n && n.length === 4 && between(n, 2010, 2020),
    eyr: n => n && n.length === 4 && between(n, 2020, 2030),
    hgt: n => {
      let m = n && n.match(/^(\d+)(cm|in)$/);
      return (
        m &&
        ((m[2] === "cm" && between(m[1], 150, 193)) ||
          (m[2] === "in" && between(m[1], 59, 76)))
      );
    },
    hcl: n => n && !!n.match(/^#[0-9a-f]{6}$/),
    ecl: n => n && "amb blu brn gry grn hzl oth".split(" ").includes(n),
    pid: n => n && !!n.match(/^[0-9]{9}$/),
  };
  return solve(input, validations);
}

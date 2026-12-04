function deepSum(obj, ignore) {
  if (Array.isArray(obj)) {
    return obj.reduce((sum, x) => sum + deepSum(x, ignore), 0);
  } else if (typeof obj === "object") {
    let values = Object.values(obj);
    return ignore && values.includes(ignore) ? 0 : deepSum(values, ignore);
  } else {
    return typeof obj === "number" ? obj : 0;
  }
}

export function part1(input) {
  return deepSum(JSON.parse(input));
}

export function part2(input) {
  return deepSum(JSON.parse(input), "red");
}

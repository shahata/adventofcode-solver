// builds the file system as nested objects: a directory is an object,
// a file is its size
function parse(input) {
  let lines = input.split("\n");
  let fileSystem = {};
  let currentDir = [];
  for (let line of lines) {
    if (line.startsWith("$ cd ")) {
      let dir = line.slice(5);
      if (dir === "/") currentDir = [];
      else if (dir === "..") currentDir.pop();
      else currentDir.push(dir);
    } else if (!line.startsWith("$")) {
      let [size, name] = line.split(" ");
      let cd = currentDir.reduce((obj, d) => obj[d], fileSystem);
      cd[name] ??= size === "dir" ? {} : +size;
    }
  }
  return fileSystem;
}

// adds the total size of dir and of every directory inside it to sizes,
// returns the total size of dir
function collectSizes(dir, sizes) {
  let total = 0;
  for (let entry of Object.values(dir)) {
    if (Number.isInteger(entry)) total += entry;
    else total += collectSizes(entry, sizes);
  }
  sizes.push(total);
  return total;
}

export function part1(input) {
  let sizes = [];
  collectSizes(parse(input), sizes);
  return sizes.filter(x => x <= 100000).reduce((a, b) => a + b, 0);
}

export function part2(input) {
  let sizes = [];
  let used = collectSizes(parse(input), sizes);
  let free = 70000000 - used;
  let missing = 30000000 - free;
  return Math.min(...sizes.filter(x => x >= missing));
}

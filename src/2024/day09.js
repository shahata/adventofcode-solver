const FREE = -1;

// the disk is a list of spans, each is either a file or free space
function parse(input) {
  let disk = [];
  for (let i = 0; i < input.length; i++) {
    if (i % 2 === 0) disk.push({ id: i / 2, count: +input[i] });
    else disk.push({ id: FREE, count: +input[i] });
  }
  return disk;
}

function checksum(disk) {
  let sum = 0;
  let index = 0;
  for (let i = 0; i < disk.length; i++) {
    for (let j = 0; j < disk[i].count; j++) {
      if (disk[i].id !== FREE) sum += disk[i].id * index;
      index++;
    }
  }
  return sum;
}

// splits span i in two, so that the first one has `count` blocks
function split(disk, i, count) {
  let add = [
    { id: disk[i].id, count },
    { id: disk[i].id, count: disk[i].count - count },
  ];
  disk.splice(i, 1, ...add);
}

// Moves as much as possible of the file at `from` into the free span at `to`:
// the bigger of the two is split so both have the same size and are swapped.
// Returns the new index of `from` (splitting shifts it), the part of the file
// that did not fit is right before it.
function move(disk, from, to) {
  if (disk[to].count > disk[from].count) {
    split(disk, to, disk[from].count);
    from++;
  }
  if (disk[from].count > disk[to].count) {
    split(disk, from, disk[from].count - disk[to].count);
    from++;
  }
  [disk[to].id, disk[from].id] = [disk[from].id, disk[to].id];
  return from;
}

export function part1(input, wholeFiles = false) {
  let disk = parse(input);
  // Free space left of the files we still need to move only shrinks, so the
  // leftmost free span with room for n blocks never moves to the left and
  // each search can resume from where the previous search for n blocks ended.
  let searchFrom = new Array(10).fill(0);
  for (let i = disk.length - 1; i >= 0; i--) {
    if (disk[i].id === FREE) continue;
    let blocks = wholeFiles ? disk[i].count : 1;
    let free = searchFrom[blocks];
    while (free < i && (disk[free].id !== FREE || disk[free].count < blocks)) {
      free++;
    }
    searchFrom[blocks] = free;
    if (free < i) i = move(disk, i, free);
  }
  return checksum(disk);
}

export function part2(input) {
  return part1(input, true);
}

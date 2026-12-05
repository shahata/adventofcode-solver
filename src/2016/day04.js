function parseRoom(s) {
  let [, name, sector, checksum] = s.match(/^(.*)-(\d+)\[(.*)\]$/);
  return { name, sector: +sector, checksum };
}

// the five most common letters, ties broken alphabetically
function checksum(name) {
  let occurrences = {};
  for (let c of name.replaceAll("-", "")) {
    occurrences[c] = (occurrences[c] || 0) + 1;
  }
  return Object.keys(occurrences)
    .sort(
      (a, b) =>
        occurrences[b] - occurrences[a] || a.charCodeAt(0) - b.charCodeAt(0),
    )
    .slice(0, 5)
    .join("");
}

function shift(c, times) {
  let a = "a".charCodeAt(0);
  return String.fromCharCode(((c.charCodeAt(0) - a + times) % 26) + a);
}

function decrypt(name, sector) {
  return name
    .split("-")
    .map(word =>
      word
        .split("")
        .map(c => shift(c, sector))
        .join(""),
    )
    .join(" ");
}

function parse(input) {
  return input
    .split("\n")
    .map(parseRoom)
    .filter(room => room.checksum === checksum(room.name));
}

export function part1(input) {
  let rooms = parse(input);
  return rooms.reduce((sum, room) => sum + room.sector, 0);
}

// the puzzle doesn't say it, but this is how the room is named in all inputs
export function part2(input, name = "northpole object storage") {
  let rooms = parse(input);
  let room = rooms.find(room => decrypt(room.name, room.sector) === name);
  return room && room.sector;
}

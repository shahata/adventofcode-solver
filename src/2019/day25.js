import { execute } from "./day09.js";
import { powerSet } from "combinatorial-generators";

const CHECKPOINT = "== Security Checkpoint ==";
const PRESSURE_FLOOR = "== Pressure-Sensitive Floor ==";

const opposite = { north: "south", south: "north", west: "east", east: "west" };

// taking any of these ends the game or gets the droid stuck (they are the
// same in all inputs)
const dangerousItems = [
  "escape pod",
  "infinite loop",
  "molten lava",
  "giant electromagnet",
  "photons",
];

// plays the game by reading each line the droid prints and typing a command
// whenever it asks for one:
// 1. wander around until all the doors of all the rooms were tried, taking
//    every safe item on the way
// 2. get back to the security checkpoint and try to pass the pressure sensitive
//    floor with different sets of items until the droid has the right weight
export function part1(input) {
  let section, doors, items, name, combinations, exit, result;
  let map = {};
  let output = [];
  let commands = [];
  let inventory = [];

  function pushCommand(cmd) {
    commands = commands.concat(`${cmd}\n`.split("").map(x => x.charCodeAt(0)));
  }

  function readyForChecks() {
    return (
      name === CHECKPOINT &&
      Object.values(map).every(x => x.doors.length === x.walked.size)
    );
  }

  function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  function nextCommand() {
    if (items.length) {
      let item = items.shift();
      pushCommand(`take ${item}`);
      inventory.push(item);
    } else if (readyForChecks()) {
      // drop items until we hold only the next set of items and then try to
      // pass. when it fails we are thrown back to the checkpoint, where the
      // dropped items are listed again so we take all of them back (above)
      combinations = combinations || [...powerSet(inventory)].slice(1);
      let next = combinations[0];
      let remove = inventory.find(x => !next.includes(x));
      if (remove) {
        pushCommand(`drop ${remove}`);
        inventory = inventory.filter(x => x !== remove);
      } else {
        combinations.shift();
        pushCommand(exit);
      }
    } else {
      // prefer a door we did not try yet, otherwise walk randomly until we
      // get to a room that has one (or to the checkpoint when all were tried)
      let room = map[name];
      let options = room.doors.filter(x => !room.walked.has(x));
      let direction = randomItem(options.length ? options : room.doors);
      room.walked.add(direction);
      pushCommand(direction);
    }
  }

  function parse(line) {
    if (line[0] !== "-") {
      section = "";
    }
    if (line[0] === "=") {
      name = line;
      doors = [];
      items = [];
    }
    if (section === "doors") {
      let door = line.replace("- ", "");
      if (name === PRESSURE_FLOOR) {
        // the only door of the floor leads back to the checkpoint
        exit = opposite[door];
      }
      doors.push(door);
    }
    if (section === "items") {
      let item = line.replace("- ", "");
      if (!dangerousItems.includes(item)) {
        items.push(item);
      }
    }
    if (line === "Doors here lead:") {
      section = "doors";
    }
    if (line === "Items here:") {
      section = "items";
    }
    let password = line.match(/You should be able to get in by typing (\d+)/);
    if (password) {
      result = password[1];
    }
    if (line === "Command?") {
      map[name] = map[name] || { doors, walked: new Set() };
      nextCommand();
    }
  }

  function write(x) {
    if (x === 10) {
      parse(output.map(x => String.fromCharCode(x)).join(""));
      output = [];
    } else {
      output.push(x);
    }
  }

  let user = { input: () => commands.shift(), output: write, base: 0 };
  let memory = input.split(",").map(Number);
  let ip = 0;
  while (!result) {
    ip = execute(memory, ip, user);
  }
  return result;
}

export function part2() {
  return undefined;
}

function parse(input) {
  return input.split(",").map(move => {
    let [a, b] = move.slice(1).split("/");
    if (move[0] === "s") return { type: "spin", size: +a };
    if (move[0] === "x") return { type: "exchange", a: +a, b: +b };
    return { type: "partner", a, b };
  });
}

function swap(programs, i, j) {
  [programs[i], programs[j]] = [programs[j], programs[i]];
}

function dance(order, moves) {
  let programs = order.split("");
  for (let move of moves) {
    if (move.type === "spin") {
      let moved = programs.splice(programs.length - move.size);
      programs.unshift(...moved);
    } else if (move.type === "exchange") {
      swap(programs, move.a, move.b);
    } else {
      swap(programs, programs.indexOf(move.a), programs.indexOf(move.b));
    }
  }
  return programs.join("");
}

export function part1(input, order = "abcdefghijklmnop") {
  return dance(order, parse(input));
}

export function part2(input, order = "abcdefghijklmnop", times = 1e9) {
  let commands = parse(input);
  let memory = {};
  let i;
  for (i = 0; i < times; i++) {
    // the orders start repeating after a few dances, so once we see an order
    // again we skip as many whole loops as fit in the dances that are left
    if (memory[order]) {
      let loop = i - memory[order];
      i += times - (times % loop);
      while (i > times - 1) {
        i -= loop;
      }
    } else {
      memory[order] = i;
    }
    order = dance(order, commands);
  }
  return order;
}

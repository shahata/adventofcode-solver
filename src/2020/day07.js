function parse(input) {
  return input.split("\n").map(line => {
    let [color, content] = line.split(" contain ");
    color = color.replace(/ bags?\.?/, "");
    content = content.split(", ").map(x => x.replace(/ bags?\.?/, ""));
    content = content
      .filter(x => x !== "no other")
      .map(x => {
        let [, count, color] = x.match(/^(\d+) (.*)$/);
        return { color, count: +count };
      });
    return { color, content };
  });
}

// collects all the bags that can (eventually) contain the given color
function walk1(graph, color, total = new Set()) {
  graph[color]?.forEach(c => {
    if (!total.has(c)) {
      total.add(c);
      walk1(graph, c, total);
    }
  });
  return total;
}

export function part1(input) {
  let bags = parse(input);
  // reversed graph: color -> the colors of bags that directly contain it
  let graph = {};
  bags.forEach(bag => {
    bag.content.forEach(({ color }) => {
      graph[color] = (graph[color] || []).concat(bag.color);
    });
  });
  return walk1(graph, "shiny gold").size;
}

// counts the bag itself plus all the bags inside it
function walk2(graph, color) {
  return graph[color].reduce((sum, bag) => {
    return sum + bag.count * walk2(graph, bag.color);
  }, 1);
}

export function part2(input) {
  let bags = parse(input);
  let graph = {};
  bags.forEach(bag => (graph[bag.color] = bag.content));
  return walk2(graph, "shiny gold") - 1;
}

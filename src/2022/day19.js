function parse(input) {
  let indexMap = { ore: 0, clay: 1, obsidian: 2, geode: 3 };
  return input.split("\n").map(line => {
    let [, plans] = line.split(": ");
    plans = plans.split(". ").map(line => {
      let [, cost] = line.match(/^Each [^\s]+ robot costs ([^.]*)\.?$/);
      let requirements = [0, 0, 0, 0];
      cost.split(" and ").forEach(s => {
        let [resourceCount, resourceType] = s.split(" ");
        requirements[indexMap[resourceType]] = +resourceCount;
      });
      return requirements;
    });
    return plans;
  });
}

// instead of deciding what to do every minute, each step decides which robot
// to build next and jumps ahead to the minute it is ready
function best(blueprint, timeAvailable) {
  let queue = [
    {
      resources: [0, 0, 0, 0],
      robots: [1, 0, 0, 0],
      time: timeAvailable,
    },
  ];
  let max = 0;
  // only one robot is built per minute, so there is no use in collecting more
  // of a resource per minute than the most expensive robot costs
  let maxNeeded = [
    Math.max(...blueprint.map(cost => cost[0])),
    Math.max(...blueprint.map(cost => cost[1])),
    Math.max(...blueprint.map(cost => cost[2])),
    Infinity,
  ];
  while (queue.length > 0) {
    let next = queue.pop();
    let { resources, robots, time } = next;
    let geodes = resources[3] + robots[3] * time;
    max = Math.max(max, geodes);
    // skip if we cannot beat the max even when ore and clay are free and the
    // factory builds an obsidian robot every minute, plus a geode robot
    // whenever there is enough obsidian for one
    let obsidian = resources[2];
    let obsidianRobots = robots[2];
    for (let left = time - 1; left > 0; left--) {
      if (obsidian >= blueprint[3][2]) {
        obsidian -= blueprint[3][2];
        geodes += left;
      }
      obsidian += obsidianRobots++;
    }
    if (geodes <= max) continue;

    blueprint.forEach((requirements, robotType) => {
      if (robots[robotType] >= maxNeeded[robotType]) return;
      let buildTime = 1;
      requirements.forEach((cost, r) => {
        let timeForResource = Math.ceil((cost - resources[r]) / robots[r]);
        if (cost > 0) buildTime = Math.max(buildTime, timeForResource + 1);
      });
      if (buildTime < time) {
        let nextResources = [...resources];
        let nextRobots = [...robots];
        requirements.forEach((cost, r) => {
          nextResources[r] += robots[r] * buildTime - cost;
        });
        nextRobots[robotType]++;
        queue.push({
          resources: nextResources,
          robots: nextRobots,
          time: time - buildTime,
        });
      }
    });
  }
  return max;
}

export function part1(input) {
  let blueprints = parse(input);
  let score = 0;
  blueprints.forEach((blueprint, i) => {
    score += (i + 1) * best(blueprint, 24);
  });
  return score;
}

export function part2(input) {
  let blueprints = parse(input);
  let score = 1;
  blueprints.slice(0, 3).forEach(blueprint => {
    score *= best(blueprint, 32);
  });
  return score;
}

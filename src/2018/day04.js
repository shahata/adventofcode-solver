// returns for every guard that ever slept the total minutes asleep and how
// many times the guard was asleep on each minute of the midnight hour
function calcSleep(input) {
  // timestamps are written as year-month-day hour:minute, so sorting the
  // lines as text puts the records in chronological order
  let lines = input
    .split("\n")
    .sort()
    .map(x => {
      let regex = /^\[[\d-]+ \d+:(\d+)\] .* (#|asleep|up)(\d+)?/;
      let [, time, verb, id] = x.match(regex);
      return { time: +time, verb, id: +id };
    });
  let sleep = new Map();
  let initial = id => ({ id, total: 0, mins: new Array(60).fill(0) });
  let current, start;
  lines.forEach(line => {
    if (line.verb === "#") {
      current = line.id;
    } else if (line.verb === "asleep") {
      start = line.time;
    } else {
      let guard = sleep.get(current) || initial(current);
      for (let i = start; i < line.time; i++) {
        guard.total++;
        guard.mins[i]++;
      }
      sleep.set(current, guard);
    }
  });
  return Array.from(sleep.values());
}

function sleepyMin(guard) {
  let times = Math.max(...guard.mins);
  return { min: guard.mins.indexOf(times), times };
}

function sleepyGuard(guards, fn) {
  return guards.reduce((a, b) => (fn(b) > fn(a) ? b : a));
}

function checksum(input, fn) {
  let guards = calcSleep(input);
  let guard = sleepyGuard(guards, fn);
  return guard.id * sleepyMin(guard).min;
}

export function part1(input) {
  return checksum(input, guard => guard.total);
}

export function part2(input) {
  return checksum(input, guard => sleepyMin(guard).times);
}

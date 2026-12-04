import { ocr } from "../utils/ocr.js";

function move(points, seconds) {
  return points.map(p => ({
    x: p.x + p.xDiff * seconds,
    y: p.y + p.yDiff * seconds,
  }));
}

function size(points) {
  return points.reduce(
    ({ start, end }, p) => ({
      start: { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y) },
      end: { x: Math.max(end.x, p.x + 1), y: Math.max(end.y, p.y + 1) },
    }),
    {
      start: { x: Infinity, y: Infinity },
      end: { x: -Infinity, y: -Infinity },
    },
  );
}

function print(points) {
  let { start, end } = size(points);
  let arr = (size, fill) => new Array(size).fill(fill);
  let banner = arr(end.y - start.y).map(() => arr(end.x - start.x, "."));
  points.forEach(p => (banner[p.y - start.y][p.x - start.x] = "#"));
  return banner.map(x => x.join("")).join("\n");
}

export function day(input) {
  let points = input.split("\n").map(line => {
    let [x, y, xDiff, yDiff] = line.match(/-?\d+/g).map(Number);
    return { x, y, xDiff, yDiff };
  });

  // The points converge to form the message and then drift apart again, so
  // assume the message appears at the second they span the minimal height.
  let heightAfter = seconds => {
    let { start, end } = size(move(points, seconds));
    return end.y - start.y;
  };
  let secs = 0;
  let height = heightAfter(0);
  let nextHeight = heightAfter(1);
  while (nextHeight < height) {
    secs++;
    height = nextHeight;
    nextHeight = heightAfter(secs + 1);
  }

  return { part1: ocr(print(move(points, secs))), part2: secs };
}

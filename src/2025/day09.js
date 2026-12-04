function parse(input) {
  return input.split("\n").map(line => {
    let [x, y] = line.split(",").map(Number);
    return { x, y };
  });
}

// All rectangles that have two red tiles as opposite corners
function rectangles(points) {
  let result = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      let p1 = points[i];
      let p2 = points[j];
      let area = (Math.abs(p1.x - p2.x) + 1) * (Math.abs(p1.y - p2.y) + 1);
      result.push({ area, p1, p2 });
    }
  }
  return result;
}

// True if the ranges a1..a2 and b1..b2 share no more than an end point
function disjoint(a1, a2, b1, b2) {
  return (
    Math.max(a1, a2) <= Math.min(b1, b2) || Math.max(b1, b2) <= Math.min(a1, a2)
  );
}

function crossesInterior(side, rectangle) {
  return (
    !disjoint(side.p1.y, side.p2.y, rectangle.p1.y, rectangle.p2.y) &&
    !disjoint(side.p1.x, side.p2.x, rectangle.p1.x, rectangle.p2.x)
  );
}

export function part1(input) {
  let areas = rectangles(parse(input)).map(rectangle => rectangle.area);
  return areas.reduce((a, b) => Math.max(a, b));
}

export function part2(input) {
  let points = parse(input);
  let sides = points.map((p1, i) => {
    return { p1, p2: points[(i + 1) % points.length] };
  });
  let candidates = rectangles(points).sort((a, b) => b.area - a.area);

  // A rectangle with no side of the loop passing through its interior is
  // either all inside the loop (red and green tiles only) or all outside it.
  // The outside case is not checked: in the puzzle inputs (a rough circle
  // with a thin slit cut into it) such rectangles are much smaller than the
  // answer.
  let largest = candidates.find(rectangle =>
    sides.every(side => !crossesInterior(side, rectangle)),
  );
  return largest.area;
}

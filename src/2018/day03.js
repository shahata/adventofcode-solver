function parseClaims(input) {
  return input.split("\n").map(claim => {
    let [, id, x, y, w, h] = claim
      .match(/^#(\d+) @ (\d+),(\d+): (\d+)x(\d+)$/)
      .map(Number);
    return { id, x, y, w, h };
  });
}

// counts how many claims cover each square inch of the fabric
function resolveClaims(claims) {
  let width = Math.max(...claims.map(claim => claim.x + claim.w));
  let height = Math.max(...claims.map(claim => claim.y + claim.h));
  let fabric = Array.from({ length: height }, () => new Uint16Array(width));
  claims.forEach(claim => {
    for (let y = claim.y; y < claim.y + claim.h; y++) {
      for (let x = claim.x; x < claim.x + claim.w; x++) {
        fabric[y][x]++;
      }
    }
  });
  return fabric;
}

function isIntact(claim, fabric) {
  for (let y = claim.y; y < claim.y + claim.h; y++) {
    for (let x = claim.x; x < claim.x + claim.w; x++) {
      if (fabric[y][x] > 1) return false;
    }
  }
  return true;
}

export function part1(input) {
  let claims = parseClaims(input);
  let fabric = resolveClaims(claims);
  let conflicts = 0;
  for (let row of fabric) {
    for (let count of row) {
      if (count >= 2) conflicts++;
    }
  }
  return conflicts;
}

export function part2(input) {
  let claims = parseClaims(input);
  let fabric = resolveClaims(claims);
  return claims.find(claim => isIntact(claim, fabric)).id;
}

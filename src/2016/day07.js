// an abba is two different characters followed by the same two reversed.
// there must be one, and none after an opening bracket which was not closed.
function tls(ip) {
  return ip.match(/(.)(?!\1)(.)\2\1/) && !ip.match(/\[[^\]]*(.)(?!\1)(.)\2\1/);
}

// an aba outside of brackets with its bab inside brackets later on,
// or the other way around: a bab inside brackets and then its aba outside
function ssl(ip) {
  return (
    ip.match(/(?:^|\])[^[\]]*(.)(?!\1)(.)\1.*\[[^\]]*\2\1\2/) ||
    ip.match(/\[[^\]]*(.)(?!\1)(.)\1.*\][^[]*\2\1\2/)
  );
}

export function part1(input) {
  return input.split("\n").filter(tls).length;
}

export function part2(input) {
  return input.split("\n").filter(ssl).length;
}

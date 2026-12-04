export function divisors(x) {
  let result = [];
  let sqrt = Math.sqrt(x);
  for (let i = 1; i <= sqrt; i++) {
    if (x % i === 0) {
      result.push(i);
      if (i !== sqrt) {
        result.push(x / i);
      }
    }
  }
  return result;
}

// lcm = a / gcd(a, b) * b (dividing first keeps the numbers small)
export function lcm(numbers) {
  return numbers.reduce((a, b) => (a / gcd(a, b)) * b);
}

function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

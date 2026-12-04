function fft(digits) {
  let pattern = [0, 1, 0, -1];
  let result = [];
  for (let i = 0; i < digits.length; i++) {
    let calc = 0;
    // the pattern for digit i starts with i zeros, so skip them
    for (let j = i; j < digits.length; j++) {
      calc += digits[j] * pattern[Math.floor((j + 1) / (i + 1)) % 4];
    }
    result.push(Math.abs(calc) % 10);
  }
  return result;
}

// in the second half of the signal the pattern for digit i is i zeros followed
// only by ones, so each digit becomes the sum of itself and all the digits
// after it, which is itself plus the new value of the next digit
function fftSecondHalf(digits) {
  for (let i = digits.length - 2; i >= 0; i--) {
    digits[i] = (digits[i] + digits[i + 1]) % 10;
  }
}

export function part1(input, phases = 100) {
  let digits = input.split("").map(Number);
  for (let i = 0; i < phases; i++) {
    digits = fft(digits);
  }
  return digits.slice(0, 8).join("");
}

// calculating the whole signal is far too slow, but a digit depends only on
// the digits after it, and the message offset is always in the second half of
// the signal, where a phase can be calculated with a single pass
export function part2(input) {
  let offset = +input.slice(0, 7);
  let digits = input.repeat(10000).slice(offset).split("").map(Number);
  for (let i = 0; i < 100; i++) {
    fftSecondHalf(digits);
  }
  return digits.slice(0, 8).join("");
}

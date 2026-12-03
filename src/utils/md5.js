// A plain js md5, which is much faster than node:crypto for hashing millions
// of short strings since nothing is allocated per hash (ascii input only)
const K = new Int32Array(64).map((_, i) =>
  Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32),
);
const HEX = "0123456789abcdef";
const HEX_CODES = new Uint8Array(16).map((_, i) => HEX.charCodeAt(i));
const state = new Int32Array(4);
const words = new Int32Array(16);

function rotate(x, s) {
  return (x << s) | (x >>> (32 - s));
}

function reset() {
  state[0] = 0x67452301;
  state[1] = 0xefcdab89;
  state[2] = 0x98badcfe;
  state[3] = 0x10325476;
}

function block() {
  let a = state[0];
  let b = state[1];
  let c = state[2];
  let d = state[3];
  let f;
  for (let i = 0; i < 16; i += 4) {
    f = (a + ((b & c) | (~b & d)) + K[i] + words[i]) | 0;
    a = (b + rotate(f, 7)) | 0;
    f = (d + ((a & b) | (~a & c)) + K[i + 1] + words[i + 1]) | 0;
    d = (a + rotate(f, 12)) | 0;
    f = (c + ((d & a) | (~d & b)) + K[i + 2] + words[i + 2]) | 0;
    c = (d + rotate(f, 17)) | 0;
    f = (b + ((c & d) | (~c & a)) + K[i + 3] + words[i + 3]) | 0;
    b = (c + rotate(f, 22)) | 0;
  }
  for (let i = 16; i < 32; i += 4) {
    f = (a + ((d & b) | (~d & c)) + K[i] + words[(5 * i + 1) & 15]) | 0;
    a = (b + rotate(f, 5)) | 0;
    f = (d + ((c & a) | (~c & b)) + K[i + 1] + words[(5 * i + 6) & 15]) | 0;
    d = (a + rotate(f, 9)) | 0;
    f = (c + ((b & d) | (~b & a)) + K[i + 2] + words[(5 * i + 11) & 15]) | 0;
    c = (d + rotate(f, 14)) | 0;
    f = (b + ((a & c) | (~a & d)) + K[i + 3] + words[(5 * i + 16) & 15]) | 0;
    b = (c + rotate(f, 20)) | 0;
  }
  for (let i = 32; i < 48; i += 4) {
    f = (a + (b ^ c ^ d) + K[i] + words[(3 * i + 5) & 15]) | 0;
    a = (b + rotate(f, 4)) | 0;
    f = (d + (a ^ b ^ c) + K[i + 1] + words[(3 * i + 8) & 15]) | 0;
    d = (a + rotate(f, 11)) | 0;
    f = (c + (d ^ a ^ b) + K[i + 2] + words[(3 * i + 11) & 15]) | 0;
    c = (d + rotate(f, 16)) | 0;
    f = (b + (c ^ d ^ a) + K[i + 3] + words[(3 * i + 14) & 15]) | 0;
    b = (c + rotate(f, 23)) | 0;
  }
  for (let i = 48; i < 64; i += 4) {
    f = (a + (c ^ (b | ~d)) + K[i] + words[(7 * i) & 15]) | 0;
    a = (b + rotate(f, 6)) | 0;
    f = (d + (b ^ (a | ~c)) + K[i + 1] + words[(7 * i + 7) & 15]) | 0;
    d = (a + rotate(f, 10)) | 0;
    f = (c + (a ^ (d | ~b)) + K[i + 2] + words[(7 * i + 14) & 15]) | 0;
    c = (d + rotate(f, 15)) | 0;
    f = (b + (d ^ (c | ~a)) + K[i + 3] + words[(7 * i + 21) & 15]) | 0;
    b = (c + rotate(f, 21)) | 0;
  }
  state[0] += a;
  state[1] += b;
  state[2] += c;
  state[3] += d;
}

function digest(str) {
  let length = str.length;
  reset();
  words.fill(0);
  for (let i = 0; i < length; i++) {
    words[(i & 63) >> 2] |= str.charCodeAt(i) << ((i & 3) << 3);
    if ((i & 63) === 63) {
      block();
      words.fill(0);
    }
  }
  words[(length & 63) >> 2] |= 0x80 << ((length & 3) << 3);
  if ((length & 63) > 55) {
    block();
    words.fill(0);
  }
  words[14] = length << 3;
  words[15] = length >>> 29;
  block();
}

// hash the hex representation of the current digest
function digestHex() {
  for (let i = 0; i < 4; i++) {
    let x = state[i];
    words[i * 2] =
      HEX_CODES[(x >>> 4) & 15] |
      (HEX_CODES[x & 15] << 8) |
      (HEX_CODES[(x >>> 12) & 15] << 16) |
      (HEX_CODES[(x >>> 8) & 15] << 24);
    words[i * 2 + 1] =
      HEX_CODES[(x >>> 20) & 15] |
      (HEX_CODES[(x >>> 16) & 15] << 8) |
      (HEX_CODES[x >>> 28] << 16) |
      (HEX_CODES[(x >>> 24) & 15] << 24);
  }
  words[8] = 0x80;
  words[9] = words[10] = words[11] = words[12] = words[13] = words[15] = 0;
  words[14] = 256;
  reset();
  block();
}

// md5 of str as hex, hashing the result again and again if times > 1
export default function md5(str, times = 1) {
  digest(str);
  for (let i = 1; i < times; i++) digestHex();
  let hex = "";
  for (let i = 0; i < 16; i++) {
    let byte = (state[i >> 2] >>> ((i & 3) << 3)) & 255;
    hex += HEX[byte >> 4] + HEX[byte & 15];
  }
  return hex;
}

// the first 8 hex digits of the md5 of str, as a number
export function md5Prefix(str) {
  digest(str);
  let x = state[0];
  return (
    (((x & 255) << 24) |
      ((x & 0xff00) << 8) |
      ((x >>> 8) & 0xff00) |
      (x >>> 24)) >>>
    0
  );
}

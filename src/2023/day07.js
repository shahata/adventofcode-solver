function getHandType(hand) {
  // a joker (1) acts as whichever card makes the strongest hand
  if (hand.includes(1)) {
    return Math.max(
      ...[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(option => {
        let i = hand.indexOf(1);
        return getHandType([...hand.slice(0, i), option, ...hand.slice(i + 1)]);
      }),
    );
  }
  let counts = hand.reduce((acc, card) => {
    acc[card] = acc[card] || 0;
    acc[card]++;
    return acc;
  }, {});
  let countsArray = Object.values(counts);
  if (countsArray.includes(5)) return 6;
  if (countsArray.includes(4)) return 5;
  if (countsArray.includes(3) && countsArray.includes(2)) return 4;
  if (countsArray.includes(3)) return 3;
  if (countsArray.filter(count => count === 2).length === 2) return 2;
  if (countsArray.includes(2)) return 1;
  return 0;
}

function compare(a, b) {
  if (a.type !== b.type) return a.type - b.type;
  for (let i = 0; i < a.hand.length; i++) {
    if (a.hand[i] !== b.hand[i]) return a.hand[i] - b.hand[i];
  }
  return 0;
}

function cardNumber(card, jokers) {
  if (card === "T") return 10;
  if (card === "J") return jokers ? 1 : 11;
  if (card === "Q") return 12;
  if (card === "K") return 13;
  if (card === "A") return 14;
  return +card;
}

export function part1(input, jokers = false) {
  let hands = input
    .split("\n")
    .map(line => {
      let [hand, bid] = line.split(" ");
      hand = hand.split("").map(card => cardNumber(card, jokers));
      return { bid: +bid, hand, type: getHandType(hand) };
    })
    .sort(compare);

  return hands.reduce((acc, hand, index) => acc + hand.bid * (index + 1), 0);
}

export function part2(input) {
  return part1(input, true);
}

import { memoize } from "../utils/memoize.js";

// All spells are modeled as effects: `effect` is applied at the start of each
// of the next `turns` turns (both player and boss turns). Missile and Drain are
// instant, but applying them at the start of the following boss turn, before
// the boss attacks, gives exactly the same result.
const spells = {
  Missile: {
    mana: 53,
    effect: game => {
      return { ...game, boss: { ...game.boss, hit: game.boss.hit - 4 } };
    },
    turns: 1,
  },
  Drain: {
    mana: 73,
    effect: game => {
      return {
        ...game,
        boss: { ...game.boss, hit: game.boss.hit - 2 },
        hero: { ...game.hero, hit: game.hero.hit + 2 },
      };
    },
    turns: 1,
  },
  Shield: {
    mana: 113,
    effect: game => {
      return { ...game, hero: { ...game.hero, armor: 7 } };
    },
    turns: 6,
  },
  Poison: {
    mana: 173,
    effect: game => {
      return { ...game, boss: { ...game.boss, hit: game.boss.hit - 3 } };
    },
    turns: 6,
  },
  Recharge: {
    mana: 229,
    effect: game => {
      return { ...game, hero: { ...game.hero, mana: game.hero.mana + 101 } };
    },
    turns: 5,
  },
};

// an effect can be cast again on the same turn it ends
function canSpell(spell, game) {
  return game.hero.mana >= spells[spell].mana && game.active[spell] === 0;
}

// start of a turn: apply all active effects and decrease their timers
function runSpells(game) {
  // armor is only there while the shield effect is active
  game = { ...game, hero: { ...game.hero, armor: 0 } };
  for (let spell in game.active) {
    if (game.active[spell] > 0) {
      game = spells[spell].effect(game);
      game = {
        ...game,
        active: { ...game.active, [spell]: game.active[spell] - 1 },
      };
    }
  }
  return game;
}

function castSpell(spell, game) {
  return {
    ...game,
    hero: { ...game.hero, mana: game.hero.mana - spells[spell].mana },
    active: { ...game.active, [spell]: spells[spell].turns },
  };
}

function playBoss(game) {
  return {
    ...game,
    hero: {
      ...game.hero,
      hit: game.hero.hit - Math.max(1, game.boss.damage - game.hero.armor),
    },
  };
}

// the least mana needed to win from this state, at the start of a player turn
let play = memoize(game => {
  if (game.hard) {
    game = { ...game, hero: { ...game.hero, hit: game.hero.hit - 1 } };
  }
  if (game.hero.hit <= 0) {
    return Infinity;
  }
  game = runSpells(game);
  if (game.boss.hit <= 0) {
    return 0;
  }
  let min = Infinity;
  for (let spell in spells) {
    if (canSpell(spell, game)) {
      let move = castSpell(spell, game);
      move = runSpells(move); // boss turn starts here
      let rest = move.boss.hit <= 0 ? 0 : play(playBoss(move));
      min = Math.min(spells[spell].mana + rest, min);
    }
  }
  return min;
});

function parse(input, initialHit, initialMana, hard = false) {
  let [hit, damage] = input.match(/\d+/g);
  let hero = { hit: initialHit, mana: initialMana, armor: 0 };
  let boss = {
    hit: +hit,
    damage: +damage,
    armor: 0,
  };
  let active = Object.keys(spells).reduce(
    (obj, spell) => ({ ...obj, [spell]: 0 }),
    {},
  );
  return { hero, boss, active, hard };
}

export function part1(input, initialHit = 50, initialMana = 500) {
  return play(parse(input, initialHit, initialMana));
}

export function part2(input, initialHit = 50, initialMana = 500) {
  return play(parse(input, initialHit, initialMana, true));
}

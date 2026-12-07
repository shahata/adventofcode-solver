import { defineConfig } from "vitest/config";
import { BaseSequencer } from "vitest/node";

// The slowest tests start first, otherwise they are queued behind all the
// others and the whole run has to wait for them at the end (vitest 3.0 should
// do this by itself, but it never loads its cache of test durations)
const slowest = [
  "2016/day14",
  "2023/day21",
  "2016/day05",
  "2020/day15",
  "2017/day22",
  "2015/day04",
  "2017/day15",
];

class SlowestFirst extends BaseSequencer {
  async sort(files) {
    const rank = ({ moduleId }) =>
      slowest.findIndex(name => moduleId.includes(name)) + 1 ||
      slowest.length + 1;
    return (await super.sort(files)).sort((a, b) => rank(a) - rank(b));
  }
}

export default defineConfig({
  test: {
    testTimeout: 0,
    exclude: ["templates", "node_modules"],
    sequence: { sequencer: SlowestFirst },
  },
});

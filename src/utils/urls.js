import pkg from "../../package-lock.json" with { type: "json" };

function v(p) {
  return pkg.packages[`node_modules/${p}`].version;
}

function esmsh(name, suffix = "") {
  return { [name]: `https://esm.sh/${name}@${v(name)}${suffix}` };
}

function unpkg(name, suffix = "") {
  return { [name]: `https://cdn.jsdelivr.net/npm/${name}@${v(name)}${suffix}` };
}

export let imports = {
  ...esmsh("@datastructures-js/priority-queue"),
  ...esmsh("combinatorial-generators"),
  ...esmsh("chart.js"),
  ...unpkg("es-module-shims"),
};

function server() {
  // pages served by the local server (npm run local) use it for the API too
  if (typeof location !== "undefined" && location.hostname === "localhost") {
    return location.origin;
  } else {
    return "https://aoc.shahar-talmi.workers.dev";
  }
}

export let aocSolverServer = server();

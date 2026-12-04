import pkg from "../../package-lock.json" with { type: "json" };

function v(p) {
  return pkg.packages[`node_modules/${p}`].version;
}

function skypack(name, suffix = "") {
  return { [name]: `https://cdn.skypack.dev/${name}@${v(name)}${suffix}?min` };
}

function unpkg(name, suffix = "") {
  return { [name]: `https://cdn.jsdelivr.net/npm/${name}@${v(name)}${suffix}` };
}

export let imports = {
  ...skypack("@datastructures-js/priority-queue"),
  ...skypack("combinatorial-generators"),
  ...skypack("chart.js"),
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

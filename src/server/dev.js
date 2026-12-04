// Starts the local development server (npm run local): local.js on
// Cloudflare's runtime, at https://localhost.
//
// This uses wrangler's API rather than `wrangler dev` because the static
// files are the whole repo, and `wrangler dev` always watches its static
// files for changes, which crashes on a folder as big as node_modules.
import { unstable_startWorker } from "wrangler";

let file = name => new URL(name, import.meta.url).pathname;
let session = process.env.ADVENT_SESSION;

let worker = await unstable_startWorker({
  config: file("wrangler.local.toml"),
  bindings: session
    ? { ADVENT_SESSION: { type: "secret_text", value: session } }
    : {},
  dev: {
    watch: false,
    server: {
      httpsKeyPath: file("../../static/http-key.pem"),
      httpsCertPath: file("../../static/http-cert.pem"),
    },
  },
});
await worker.ready;
console.log(`Listening on ${await worker.url}`);

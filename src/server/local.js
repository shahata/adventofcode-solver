import worker from "./worker.js";

// Local development server (npm run local): the same worker as production,
// plus the repo's static files.
export default {
  async fetch(req, env) {
    let response = await worker.fetch(req);
    if (response.status === 404) {
      // a folder is served by its index.html
      let url = new URL(req.url);
      if (url.pathname.endsWith("/")) url.pathname += "index.html";
      response = await env.ASSETS.fetch(new Request(url, req));
    }
    return response;
  },
};

import worker from "./worker.js";

// Local development server (npm run local): the same worker as production,
// plus the repo's static files, with the session from ADVENT_SESSION filled
// in on the solver page.
export default {
  async fetch(req, env) {
    let response = await worker.fetch(req);
    if (response.status === 404) response = await env.ASSETS.fetch(req);
    let session = env.ADVENT_SESSION;
    if (
      session &&
      response.status === 200 &&
      new URL(req.url).pathname.endsWith("/solver.html")
    ) {
      let html = await response.text();
      html = html.replace('id="session"', `id="session" value="${session}"`);
      response = new Response(html, response);
    }
    return response;
  },
};

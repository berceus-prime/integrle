import index from "./src/index.html";

const server = Bun.serve({
  development: true,
  routes: {
    "/": index,
    // read per request so edits show up on reload
    "/puzzles.json": () => new Response(Bun.file("public/puzzles.json")),
  },
});
console.log(`Listening on ${server.url.href}`);

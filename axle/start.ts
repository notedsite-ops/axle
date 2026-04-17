// start.js
console.log("Axle Engine booting on http://localhost:3000");

Bun.serve({
  port: 3000,
  fetch(req) {
    const path = new URL(req.url).pathname;
    const file = Bun.file(path === "/" ? "./index.html" : `.${path}`);
    return new Response(file);
  },
});
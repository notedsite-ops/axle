// AXLE ENGINE: BUN CORE
console.log("🚀 Axle Engine Poofing into existence at http://localhost:3000");

Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname === "/" ? "/index.html" : url.pathname;
    
    // Safety check: if file exists, serve it.
    const file = Bun.file("." + path);
    if (await file.exists()) {
      return new Response(file);
    }
    
    return new Response("404: Axle resource missing at " + path, { status: 404 });
  },
});
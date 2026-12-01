// Local preview server for ./dist —  node serve.mjs  → http://localhost:4321
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(fileURLToPath(new URL(".", import.meta.url)), "dist");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".xml": "application/xml", ".txt": "text/plain", ".pdf": "application/pdf" };
const port = Number(process.env.PORT) || 4321;

createServer(async (req, res) => {
  let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([\\/])+/, "");
  let f = join(dist, p);
  if (!f.startsWith(dist)) { res.writeHead(403).end(); return; }
  try {
    if ((await stat(f)).isDirectory()) f = join(f, "index.html");
    res.writeHead(200, { "Content-Type": types[extname(f)] || "application/octet-stream" }).end(await readFile(f));
  } catch {
    res.writeHead(404, { "Content-Type": types[".html"] }).end(await readFile(join(dist, "404.html")));
  }
}).listen(port, () => console.log(`Preview: http://localhost:${port}`));

/**
 * serve_gallery.mjs — 器材总览页的零依赖静态服务
 *
 * `components/gallery.html` 通过 ES Module 直接 import `components/index.js`，
 * `components/_shared/runtime.js` 又去取 `../public/assets/*`，所以服务根必须是整个
 * `3D/` 目录，而不是 `components/`。
 *
 * 用法：node scripts/serve_gallery.mjs [--port 4180]
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(
  process.argv.includes("--port")
    ? process.argv[process.argv.indexOf("--port") + 1]
    : process.env.PORT || 4180
);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".glb": "model/gltf-binary",
  ".hdr": "application/octet-stream",
};

const server = http.createServer((req, res) => {
  const raw = decodeURIComponent((req.url || "/").split("?")[0]);
  if (raw === "/favicon.ico") {
    res.writeHead(204).end();
    return;
  }
  const rel = raw === "/" ? "/components/gallery.html" : raw;
  const file = path.normalize(path.join(ROOT, rel));

  if (!file.startsWith(ROOT)) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found: " + rel);
    return;
  }
  res.writeHead(200, {
    "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`器材总览: http://127.0.0.1:${PORT}/components/gallery.html`);
  console.log(`服务根目录: ${ROOT}  (Ctrl+C 退出)`);
});

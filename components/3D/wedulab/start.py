#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""WeduLab 教学工具集 · 本地离线镜像启动器

三件事：
  1. 纯静态服务 site/ 下的完整 Vite 构建产物（HTML/JS/CSS/字体/数据）；
  2. SPA 路由回退：/ 与 /labs/<slug> 一律返回 index.html，深链接可直接刷新；
  3. 把原站两个可选后端接口静默本地化——统计事件返回 204、反馈返回成功 JSON，
     避免控制台报错，不影响任何实验功能（实验全部为前端 WebGL 渲染）。

用法：
  python start.py [端口] [--no-open]
"""
import http.server
import json
import os
import posixpath
import socket
import sys
import urllib.parse
import webbrowser
import datetime

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, "site")
DEFAULT_PORT = 8900

MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".glb": "model/gltf-binary",
    ".gltf": "model/gltf+json",
    ".bin": "application/octet-stream",
    ".txt": "text/plain; charset=utf-8",
    ".map": "application/json; charset=utf-8",
}
STATIC_EXT = set(MIME)


LOG_PATH = os.path.join(HERE, "access.log")

# 实验解密密钥快照（源站 /api/v1/lab-key/<pid> 的离线副本）。
# 前端用 location.hostname ∈ {localhost,127.0.0.1} 判定为本地，密钥请求走本地，
# 因此这里必须返回与 .enc 匹配的真实密钥，实验才能用 AES-GCM 解密并加载。
KEYS_PATH = os.path.join(SITE, "api", "lab-keys.json")
LAB_KEYS = {}
try:
    with open(KEYS_PATH, encoding="utf-8") as _f:
        LAB_KEYS = json.load(_f)
except OSError:
    pass


class Handler(http.server.BaseHTTPRequestHandler):
    server_version = "wedulab-mirror/1.0"

    def log_message(self, fmt, *args):
        line = "%s - %s\n" % (self.address_string(), fmt % args)
        try:
            with open(LOG_PATH, "a", encoding="utf-8") as f:
                f.write(line)
        except OSError:
            pass

    def _send(self, code, body, ctype, cache="no-store", extra=None):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", cache)
        self.send_header("X-Content-Type-Options", "nosniff")
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD":
            try:
                self.wfile.write(body)
            except (BrokenPipeError, ConnectionResetError):
                pass

    def _json(self, code, obj):
        self._send(code, json.dumps(obj, ensure_ascii=False).encode("utf-8"),
                   "application/json; charset=utf-8")

    def _file(self, path, ctype=None):
        try:
            with open(path, "rb") as f:
                body = f.read()
        except OSError:
            return False
        ext = os.path.splitext(path)[1].lower()
        self._send(200, body, ctype or MIME.get(ext, "application/octet-stream"))
        return True

    def translate(self):
        raw = urllib.parse.unquote(urllib.parse.urlparse(self.path).path)
        path = posixpath.normpath(raw)
        if path.startswith("//"):
            path = "/" + path.lstrip("/")
        return path

    def do_GET(self):
        self.handle_request()

    def do_HEAD(self):
        self.handle_request()

    def do_POST(self):
        self.handle_request()

    def handle_request(self):
        path = self.translate()

        # 后端接口
        if path.startswith("/api/"):
            # 实验解密密钥：返回离线快照的真实密钥，否则加密实验无法加载
            if path.startswith("/api/v1/lab-key/"):
                pid = path[len("/api/v1/lab-key/"):].strip("/")
                if pid in LAB_KEYS:
                    self._json(200, LAB_KEYS[pid])
                else:
                    self._json(404, {"error": "key not found"})
                return
            if path.endswith("/analytics/events"):
                self._send(204, b"", "application/json")
                return
            if path.endswith("/feedback"):
                self._json(200, {"ok": True})
                return
            # 其他统计/公开数据接口静默返回，避免报错
            self._json(200, {"ok": True, "sites": [], "hits": []})
            return

        # 组件库：/components/* 映射到 components/ 目录（gallery / 组件 index.js 需要 HTTP 提供）
        if path == "/components" or path.startswith("/components/"):
            rel = path[len("/components"):].lstrip("/") or "index.html"
            croot = os.path.join(HERE, "components")
            if rel in ("index.html", ""):
                rel = "gallery.html"
            fp = os.path.join(croot, rel.replace("/", os.sep))
            if os.path.isfile(fp):
                if self._file(fp):
                    return
            self._send(404, ("404 Not Found: " + path).encode("utf-8"),
                       "text/plain; charset=utf-8")
            return

        # 静态资源
        rel = path.lstrip("/")
        if rel == "":
            rel = "index.html"
        fp = os.path.join(SITE, rel.replace("/", os.sep))
        if os.path.isfile(fp):
            if self._file(fp):
                return

        # SPA 回退：任何无扩展名路径（含 /labs/*）返回 index.html
        ext = os.path.splitext(path)[1].lower()
        if not ext:
            if self._file(os.path.join(SITE, "index.html")):
                return

        # 明确的资源路径但缺失
        if ext:
            self._send(404, ("404 Not Found: " + path).encode("utf-8"),
                       "text/plain; charset=utf-8")
            return
        self._send(404, b"404 Not Found", "text/plain; charset=utf-8")


def main():
    port = DEFAULT_PORT
    open_browser = True
    args = sys.argv[1:]
    for i, a in enumerate(args):
        if a == "--no-open":
            open_browser = False
        elif a.isdigit():
            port = int(a)

    if not os.path.isdir(SITE):
        print("错误：找不到站点目录 " + SITE, file=sys.stderr)
        sys.exit(1)

    # 端口占用自动顺延
    for _ in range(20):
        try:
            srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), Handler)
            break
        except OSError:
            port += 1
    else:
        print("错误：无法找到可用端口", file=sys.stderr)
        sys.exit(1)

    url = "http://127.0.0.1:%d/" % port
    print("WeduLab 离线镜像已就绪: " + url, flush=True)
    print("站点目录: " + SITE, flush=True)
    print("按 Ctrl+C 停止", flush=True)
    if open_browser:
        threading = __import__("threading")
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\n已停止", flush=True)
        srv.shutdown()


if __name__ == "__main__":
    main()

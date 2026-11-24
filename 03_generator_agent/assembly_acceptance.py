"""Run the registered Three.js browser checks before publishing a package."""

import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile


SCENES = {
    "physics-action-reaction", "physics-springElasticity",
    "physics-buoyancy", "physics-inclinedPlane",
}
ASSETS = ("frame.css", "exp.css", "logo.png")


def run_acceptance(html, scene, frame_dir):
    node = shutil.which("node")
    if not node:
        return {"status": "failed", "message": "找不到 Node.js，无法运行浏览器验收"}

    env = os.environ.copy()
    for relative in ("workspace/node_modules", "lib/node_modules"):
        modules = Path.home() / ".workbuddy/binaries/node" / relative
        if (modules / "playwright").is_dir():
            existing = env.get("NODE_PATH")
            env["NODE_PATH"] = os.pathsep.join(filter(None, (existing, str(modules))))

    chrome = env.get("CHROME_PATH")
    if not chrome and env.get("LOCALAPPDATA"):
        cache = Path(env["LOCALAPPDATA"]) / "ms-playwright"
        chrome = next(iter(sorted(cache.glob("chromium-*/chrome-win64/chrome.exe"), reverse=True)), None)
    if not chrome:
        chrome = shutil.which("chromium") or shutil.which("google-chrome")
    script = Path(__file__).with_suffix(".js")
    try:
        with tempfile.TemporaryDirectory(prefix="assembly-acceptance-") as directory:
            page = Path(directory) / "experiment.html"
            page.write_text(html, encoding="utf-8")
            for name in ASSETS:
                shutil.copy2(Path(frame_dir) / name, page.parent / name)
            command = [node, str(script), str(page), scene]
            if chrome:
                command.append(str(chrome))
            proc = subprocess.run(command, env=env, capture_output=True, encoding="utf-8",
                                  errors="replace", timeout=50)
    except (OSError, subprocess.TimeoutExpired) as error:
        return {"status": "failed", "message": f"浏览器验收未完成：{error}"}
    try:
        result = json.loads(proc.stdout.splitlines()[-1])
    except (IndexError, ValueError):
        return {"status": "failed", "message": (proc.stderr or proc.stdout or "浏览器未返回验收结果")[:1000]}
    if proc.returncode and result.get("status") == "passed":
        return {"status": "failed", "message": "浏览器异常退出"}
    return result

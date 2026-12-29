"""Renders scripts/objects.html into public/3d/*.webp. Needs `pip install playwright` and Google Chrome. Run from the repo root."""
import base64, functools, http.server, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent
handler = functools.partial(type("Quiet", (http.server.SimpleHTTPRequestHandler,), {"log_message": lambda *a: None}), directory=root)
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    page = p.chromium.launch(channel="chrome").new_page()
    page.on("pageerror", lambda e: print("error:", e))
    page.goto(f"http://127.0.0.1:{server.server_port}/scripts/objects.html")
    page.wait_for_function("window.ready", timeout=20000)
    for name in sys.argv[1:] or page.evaluate("names"):
        data = base64.b64decode(page.evaluate("n => render(n)", name).split(",")[1])
        (root / "public/3d" / f"{name}.webp").write_bytes(data)
        print(name, len(data) // 1024, "KB")

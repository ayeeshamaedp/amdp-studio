"""Preview the site on your computer with the same page links as Vercel.
Run:  python3 serve.py   then open http://localhost:8000"""
import http.server, os, socketserver
ROOT = os.path.dirname(os.path.abspath(__file__))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def do_GET(self):
        p = self.path.split("?")[0].rstrip("/") or "/"
        if p.startswith("/works/"): self.path = "/project.html"
        elif p in ("/about", "/services", "/works", "/contact", "/project"): self.path = p + ".html"
        return super().do_GET()
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("", int(os.environ.get("PORT", 8000))), H) as s:
    print("Open http://localhost:%d" % s.server_address[1]); s.serve_forever()

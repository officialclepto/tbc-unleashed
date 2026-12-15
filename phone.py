from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import socket, shutil
files={'index.html':'text/html','home.webp':'image/webp','logo.webp':'image/webp','game.js':'text/javascript','flight.js':'text/javascript','cast.js':'text/javascript','model.js':'text/javascript'}
class Game(BaseHTTPRequestHandler):
    def do_GET(self):
        name=self.path.split('?')[0][1:] or 'index.html'
        if name not in files:return self.send_error(404)
        p=Path(__file__).parent/name
        with p.open('rb') as f:
            self.send_response(200)
            self.send_header('Content-Type',files[name])
            self.send_header('Content-Length',str(p.stat().st_size))
            self.end_headers()
            shutil.copyfileobj(f,self.wfile)
with ThreadingHTTPServer(('',8123),Game) as server:
    print('Trusted home Wi-Fi only. Close this window to stop serving game files.')
    for ip in socket.gethostbyname_ex(socket.gethostname())[2]:print('http://'+ip+':8123/')
    server.serve_forever()

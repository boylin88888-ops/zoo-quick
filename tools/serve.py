# 本機試玩用的小伺服器（Windows 的 python http.server 有時會把 .js 當純文字，模組會載不進來）
import http.server, os, socket, sys, threading
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'   # 連線重複使用，載入比較快
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.webp': 'image/webp', '.json': 'application/json', '.glb': 'model/gltf-binary'}
    def send_head(self):   # 手機也連得到，所以 .git 之類的隱藏檔不給看
        rel = os.path.relpath(self.translate_path(self.path), os.getcwd())
        if any(x.startswith('.') and x != '.' for x in rel.split(os.sep)): self.send_error(404); return None
        return super().send_head()
    def end_headers(self): self.send_header('Cache-Control', 'no-cache'); super().end_headers()
    def log_message(self, *a): pass
class S(http.server.ThreadingHTTPServer): request_queue_size = 128; daemon_threads = True; allow_reuse_address = False   # 預設只排 5 個連線，檔案一多會被拒絕
class S6(S): address_family = socket.AF_INET6
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8797
try: threading.Thread(target=S6(('::1', port), H).serve_forever, daemon=True).start()   # localhost 會先試 IPv6
except OSError: pass
# 手機用：只開家裡網路（192.168／10／172.16-31）和 Tailscale（100.64-127），不開 Radmin VPN 之類的其他網路
def ok(ip): a, b = map(int, ip.split('.')[:2]); return (a, b) == (192, 168) or a == 10 or (a == 172 and 16 <= b < 32) or (a == 100 and 64 <= b < 128)
print(f'這台電腦：http://localhost:{port}', flush=True)
def mine():
    ips = {i[4][0] for i in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET)}
    for to in ('192.168.1.1', '100.100.100.100'):   # 主機名稱查不到 Tailscale，改問「要連去那裡會用哪個位址」（UDP connect 不會真的送封包）
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as u:
            try: u.connect((to, 9)); ips.add(u.getsockname()[0])
            except OSError: pass
    return sorted(ips)
for ip in mine():
    if not ok(ip): continue
    try: threading.Thread(target=S((ip, port), H).serve_forever, daemon=True).start()
    except OSError as e: print(ip, '開不了：', e, flush=True); continue
    print(f"手機（{'Tailscale' if ip.startswith('100.') else '同一個 Wi-Fi'}）：http://{ip}:{port}", flush=True)
S(('127.0.0.1', port), H).serve_forever()

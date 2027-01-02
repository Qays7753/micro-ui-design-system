import http.server,sys
d=sys.argv[1]
class H(http.server.SimpleHTTPRequestHandler):
  def translate_path(s,p):
    return d+p.split('?')[0].replace('/micro-ui-design-system/','/',1)
  def log_message(s,*a):pass
http.server.ThreadingHTTPServer(('127.0.0.1',5195),H).serve_forever()

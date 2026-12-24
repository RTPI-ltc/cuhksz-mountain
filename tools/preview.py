"""Local preview with byte ranges for the campus films and walking demo."""
import http.server
import os
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]


class Preview(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        self.remaining = None
        path = Path(self.translate_path(self.path))
        if path.suffix != '.mp4' or not path.is_file():
            return super().send_head()
        source = path.open('rb')
        meta = os.fstat(source.fileno())
        size = meta.st_size
        # Chrome requests a single byte range at a time. Ignore multipart
        # requests and serve the complete representation in that case.
        chunk = re.fullmatch(r'bytes=(\d*)-(\d*)', self.headers.get('Range', ''))
        if chunk and any(chunk.groups()) and self.command == 'GET':
            start, stop = chunk.groups()
            end = min(size, int(stop) + 1) if start and stop else size
            begin = int(start) if start else max(0, size - int(stop))
            if begin >= end:
                source.close()
                self.send_response(416)
                self.send_header('Content-Range', 'bytes */%d' % size)
                self.send_header('Content-Length', '0')
                self.end_headers()
                return
            source.seek(begin)
            self.remaining = end - begin
            self.send_response(206)
            self.send_header('Content-Range', 'bytes %d-%d/%d' % (begin, end-1, size))
        else:
            self.send_response(200)
        self.send_header('Content-Length', str(self.remaining or size))
        self.send_header('Content-Type', 'video/mp4')
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Last-Modified', self.date_time_string(meta.st_mtime))
        self.end_headers()
        return source

    def copyfile(self, source, out):
        try:
            if self.remaining is None:
                return super().copyfile(source, out)
            while self.remaining:
                buf = source.read(min(self.remaining, 128 * 1024))
                if not buf:
                    return
                out.write(buf)
                self.remaining -= len(buf)
        except (BrokenPipeError, ConnectionResetError):
            pass  # A seek cancels the preceding response.


if __name__ == '__main__':
    os.chdir(ROOT)
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8764
    with http.server.ThreadingHTTPServer(('127.0.0.1', port), Preview) as server:
        print('http://127.0.0.1:%d/' % port, flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass

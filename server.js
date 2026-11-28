const http = require('http');
const PORT = process.env.PORT || 10000;
const TARGET = 'https://gift.nodrive.ir/';
http.createServer(async (req, res) => {
  if (req.url !== '/check') { res.writeHead(200, {'Content-Type':'text/plain; charset=utf-8'}); res.end('برای تست برو به /check'); return; }
  const t0 = Date.now();
  try {
    const r = await fetch(TARGET, { signal: AbortSignal.timeout(15000) });
    res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify({ ok: true, status: r.status, ms: Date.now() - t0 }));
  } catch (e) {
    res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify({ ok: false, error: String(e.cause || e.message), ms: Date.now() - t0 }));
  }
}).listen(PORT, () => console.log('listening', PORT));

const https = require('https');
const fs = require('fs');
const path = require('path');

const opts = {
  key: fs.readFileSync(path.join(__dirname, 'key.pem')),
  cert: fs.readFileSync(path.join(__dirname, 'cert.pem')),
};

https.createServer(opts, (req, res) => {
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end('<!doctype html><title>TLS Test</title><h1>TLS TEST OK</h1><p>opencode-desktop-cert-continue local test passed</p>');
}).listen(8443, '127.0.0.1', () => console.log('listening https://127.0.0.1:8443/'));

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.ply': 'application/octet-stream',
};

const server = http.createServer((req, res) => {
  // 添加 COOP header（所有页面都需要）
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  
  let filePath = path.join(ROOT, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath).toLowerCase();
  
  // 只对模型页面添加 COEP（3DGS 需要），首页不添加（地图需要跨域）
  const isModelPage = filePath.includes('model1.html') || filePath.includes('model2.html');
  if (isModelPage) {
    res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
  }
  
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

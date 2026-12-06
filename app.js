const http = require('http');
const os = require('os');

// Uygulama bilgileri. Versiyon gecisi icin bu alan degistirilecek.
const appInfo = {
  name: 'jenkins-cicd-demo',
  version: "1.0.0"
};

const PORT = process.env.PORT || 3000;

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    return sendJson(res, 200, {
      message: 'Jenkins CI/CD Demo uygulamasi calisiyor',
      version: appInfo.version,
      pod: os.hostname()
    });
  }
  if (req.method === 'GET' && req.url === '/health') {
    return sendJson(res, 200, { status: 'UP', version: appInfo.version });
  }
  return sendJson(res, 404, { error: 'Not Found' });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`${appInfo.name} v${appInfo.version} ${PORT} portunda calisiyor`);
  });
}

module.exports = { server, appInfo };

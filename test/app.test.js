const test = require('node:test');
const assert = require('node:assert');
const { server } = require('../app.js');

let baseUrl;

test.before(async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => server.close());

test('GET /health -> 200 ve status UP', async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.status, 'UP');
});

test('GET / -> 200 ve version alani var', async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.ok(body.version);
});

test('Bilinmeyen adres -> 404', async () => {
  const res = await fetch(`${baseUrl}/not-ready`);
  assert.strictEqual(res.status, 404);
});
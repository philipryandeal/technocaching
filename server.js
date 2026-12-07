'use strict';
const http = require('node:http');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const page = readFileSync(join(__dirname, 'index.html'));
const guide = readFileSync(join(__dirname, 'first-stop.html'));
const spareStool = readFileSync(join(__dirname, 'the-spare-stool.html'));
const trailbook = readFileSync(join(__dirname, 'trailbook.json'));
const css = readFileSync(join(__dirname, 'style.css'));
const favicon = readFileSync(join(__dirname, 'lantern.svg'));
const bentBrassKey = readFileSync(join(__dirname, 'bent-brass-key.html'));
const souvenirs = readFileSync(join(__dirname, 'stamps-and-souvenirs.html'));
const sitemap = readFileSync(join(__dirname, 'sitemap.xml'));
const robots = readFileSync(join(__dirname, 'robots.txt'));
const routes = new Map([
  ['/', ['text/html; charset=utf-8', page]],
  ['/first-stop', ['text/html; charset=utf-8', guide]],
  ['/first-stop/', ['text/html; charset=utf-8', guide]],
  ['/trailbook/the-spare-stool', ['text/html; charset=utf-8', spareStool]],
  ['/trailbook/the-spare-stool/', ['text/html; charset=utf-8', spareStool]],
  ['/trailbook.json', ['application/json; charset=utf-8', trailbook]],
  ['/trackables', ['text/html; charset=utf-8', bentBrassKey]],
  ['/trackables/', ['text/html; charset=utf-8', bentBrassKey]],
  ['/trackables/bent-brass-key', ['text/html; charset=utf-8', bentBrassKey]],
  ['/trackables/bent-brass-key/', ['text/html; charset=utf-8', bentBrassKey]],
  ['/stamps-and-souvenirs', ['text/html; charset=utf-8', souvenirs]],
  ['/stamps-and-souvenirs/', ['text/html; charset=utf-8', souvenirs]],
  ['/sitemap.xml', ['application/xml; charset=utf-8', sitemap]],
  ['/robots.txt', ['text/plain; charset=utf-8', robots]],
  ['/field-kit.json', ['application/json; charset=utf-8', readFileSync(join(__dirname, 'field-kit.json'))]],
  ['/stamps/spare-stool.svg', ['image/svg+xml', readFileSync(join(__dirname, 'spare-stool-stamp.svg'))]],
  ['/stamps/spare-stool.txt', ['text/plain; charset=utf-8', readFileSync(join(__dirname, 'spare-stool-stamp.txt'))]],
  ['/lantern.svg', ['image/svg+xml', favicon]],
  ['/style.css', ['text/css; charset=utf-8', css]],
  ['/health', ['text/plain; charset=utf-8', 'ok\n']]
]);
http.createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end();
  }
  const path = (req.url || '/').split('?', 1)[0];
  const route = routes.get(path);
  const [type, body] = route || ['text/plain; charset=utf-8', 'Not found\n'];
  res.writeHead(route ? 200 : 404, { 'Content-Type': type });
  res.end(req.method === 'HEAD' ? undefined : body);
}).listen(Number(process.env.PORT || 3000), '0.0.0.0');

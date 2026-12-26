import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

const root = path.resolve(import.meta.dirname, '..');
const domain = 'https://cargoirantruck.com';
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const git = (...args) => execFileSync('git', args, {cwd: root, encoding: 'utf8'}).trim();
assert.equal(git('rev-parse', '--is-shallow-repository'), 'false', 'Full Git history required for lastmod');
const files = git('ls-files', '-z', '--', '*.html').split('\0').filter(Boolean);
const pages = new Map();
for (const file of files) {
  if (/^google[0-9a-f]+\.html$/.test(file)) continue;
  const html = read(file);
  const noindex = /<meta\b(?=[^>]*name=["'](?:robots|googlebot)["'])[^>]*\b(?:noindex|none)\b/i.test(html);
  if (['404.html', 'zh/404/index.html', 'en/404/index.html', 'zh/index.html'].includes(file)) {
    assert(noindex, 'Expected noindex: ' + file);
    continue;
  }
  assert(!noindex && !/<meta[^>]*http-equiv=["']refresh/i.test(html), 'Unexpected exclusion: ' + file);
  const route = '/' + file.replace(/(^|\/)index\.html$/, '$1');
  pages.set(route, {file, html});
}

const locales = {fa: '/', en: '/en/', 'zh-Hans': '/zh/'};
const topicCount = 34;
for (const prefix of Object.values(locales)) {
  const base = prefix + 'articles/';
  const topics = [...pages.keys()].filter(route => route.startsWith(base) && route !== base);
  const cards = [...pages.get(base).html.matchAll(/<a class="way-row" href="([^"]+)"/g)]
    .map(([, href]) => new URL(href, domain + base).href);
  assert.equal(topics.length, topicCount, 'Unexpected topic count: ' + base);
  assert.deepEqual(cards.sort(), topics.map(route => domain + route).sort(), 'Article index mismatch: ' + base);
}

const robots = read('robots.txt');
assert.match(robots, /User-agent: \*\s+Allow: \/\s/);
assert(robots.includes('Sitemap: ' + domain + '/sitemap.xml'));
const llms = new Set([...read('llms.txt').matchAll(/\]\((https:[^)]+)\)/g)].map(m => m[1]));
assert.deepEqual(llms, new Set([...pages.keys()].map(route => domain + route)), 'Update llms.txt links');

for (const [route, {file, html}] of pages) {
  const url = domain + route;
  const lang = html.match(/<html lang="([^"]+)"/)?.[1];
  const suffix = route === '/zh.html' ? '' : route.slice(locales[lang].length);
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  assert.equal(alternates.length, 4, 'Missing alternates: ' + file);
  for (const [code, prefix] of Object.entries({...locales, 'x-default': '/'})) {
    const target = code === 'zh-Hans' && !suffix ? '/zh.html' : prefix + suffix;
    assert(pages.has(target) && alternates.some(([, c, href]) => c === code && href === domain + target),
      'Wrong hreflang ' + code + ': ' + file);
    if (code === lang) assert.equal(route, target, 'Wrong language: ' + file);
  }
  assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [url], file);
  assert(html.includes('<meta property="og:url" content="' + url + '"'), 'Wrong og:url: ' + file);
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+#[^"']+|#[^"']+)["']/gi)) {
    const target = new URL(href, url);
    if (target.origin !== domain) continue;
    const id = decodeURIComponent(target.hash.slice(1));
    assert(pages.get(target.pathname)?.html.includes('id="' + id + '"'), 'Broken fragment ' + href + ': ' + file);
  }

  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, block]) => {
    assert(!/chinairantrucks/i.test(block), 'Off-site JSON-LD: ' + file);
    const data = JSON.parse(block);
    return data['@graph'] ?? [data];
  });
  const type = suffix.startsWith('articles/') && suffix !== 'articles/' ? 'Article'
    : ({'faq/': 'FAQPage', 'contact/': 'ContactPage', 'articles/': 'CollectionPage'}[suffix] ?? 'WebPage');
  assert(nodes.some(node => node['@type'] === type && node.url === url && node.inLanguage === lang),
    'Missing or mismatched ' + type + ' JSON-LD: ' + file);
  if (!suffix) {
    const org = nodes.find(node => node['@type'] === 'Organization');
    assert(org?.['@id'] === domain + '/#organization' && org.name === 'CargoIranTruck' && org.url === domain + '/', file);
    for (const kind of ['WebSite', 'Service']) assert(nodes.some(node => node['@type'] === kind), file);
    if (lang !== 'fa') assert(html.includes('srcset="/assets/site/hero-xinjiang-800.jpg 800w, /assets/site/hero-xinjiang.jpg 1672w" sizes="(max-width: 760px) 100vw, 60vw" width="1672" height="941"'), file);
  }
}

const entries = [...pages.keys()].sort().map(route => {
  const {file} = pages.get(route);
  const date = git('log', '-1', '--format=%cs', '--', file);
  assert.match(date, /^\d{4}-\d{2}-\d{2}$/, 'Commit before generating lastmod: ' + file);
  return '  <url><loc>' + domain + route + '</loc><lastmod>' + date + '</lastmod></url>';
});
const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries, '</urlset>', ''].join('\n');
if (process.argv.includes('--check')) {
  assert(read('sitemap.xml') === sitemap, 'Regenerate sitemap.xml after committing HTML changes');
} else {
  fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);
}
console.log('PASS:', pages.size, 'indexable URLs;', topicCount, 'topics per language; SEO metadata and links valid.');

import assert from 'node:assert/strict';
import { preview } from 'astro';
import axe from 'axe-core';
import { chromium } from 'playwright';

const canonical = 'https://veselytomas.com/';
const repositories = {
  AutoController: 'bigtcze/autocontroller',
  Tendo: 'bigtcze/tendo',
  CallHarbor: 'CallHarborMCP/callharbor',
  'Proxmox VE Exporter': 'bigtcze/pve-exporter',
};

async function checkAccessibility(page) {
  await page.addScriptTag({ content: axe.source });
  const errors = await page.evaluate(async () => {
    const { violations } = await window.axe.run({
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
    });
    return violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)]);
  });
  assert.deepEqual(errors, [], `axe violations on ${page.url()}: ${JSON.stringify(errors)}`);
}

const server = await preview({ server: { host: '127.0.0.1', port: 0 } });
const baseURL = `http://127.0.0.1:${server.port}`;
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  const page = await browser.newPage({ baseURL, reducedMotion: 'reduce' });
  const issues = [];
  page.on('pageerror', (error) => issues.push(error.message));
  page.on('requestfailed', (request) => issues.push(request.url()));
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== baseURL) issues.push(request.url());
  });

  assert.equal((await page.goto('/')).status(), 200);
  assert.equal(await page.getByRole('heading', { level: 1 }).innerText(), 'Tomáš Veselý');
  assert.match(await page.title(), /Tomáš Veselý.*Infrastructure Engineer/);
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), canonical);
  assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), canonical);
  const image = new URL(await page.locator('meta[property="og:image"]').getAttribute('content'));
  assert.equal(image.origin, new URL(canonical).origin);
  assert.equal(await page.locator('meta[name=author]').getAttribute('content'), 'Tomáš Veselý');
  assert.equal(
    await page.locator('meta[property="og:site_name"]').getAttribute('content'),
    'Tomáš Veselý',
  );
  assert.equal(await page.locator('meta[property="og:locale"]').getAttribute('content'), 'en_US');
  assert.equal(
    await page.locator('meta[name="twitter:card"]').getAttribute('content'),
    'summary_large_image',
  );
  assert.equal(
    await page.locator('meta[name="twitter:image"]').getAttribute('content'),
    image.href,
  );
  for (const selector of [
    'link[rel=apple-touch-icon]',
    'link[rel=icon][type="image/png"]',
    'link[rel=icon][type="image/svg+xml"]',
  ]) {
    const href = await page.locator(selector).getAttribute('href');
    assert.equal((await page.request.get(href)).status(), 200);
  }
  assert.equal((await page.request.get(image.pathname)).status(), 200);
  const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  assert.deepEqual(
    graph['@graph'].map((node) => node['@type']).sort(),
    ['Person', 'ProfilePage', 'WebSite'],
  );
  const person = graph['@graph'].find((node) => node['@type'] === 'Person');
  const profilePage = graph['@graph'].find((node) => node['@type'] === 'ProfilePage');
  assert.equal(profilePage.mainEntity['@id'], person['@id']);
  assert.ok(
    (await (await page.request.get('/sitemap.xml')).text()).includes(`<loc>${canonical}</loc>`),
  );
  assert.ok(
    (await (await page.request.get('/robots.txt')).text()).includes(
      `Sitemap: ${canonical}sitemap.xml`,
    ),
  );

  for (const [name, repo] of Object.entries(repositories)) {
    const link = page.getByRole('link', { name: `${name} on GitHub`, exact: true });
    assert.equal(await link.getAttribute('href'), `https://github.com/${repo}`);
  }
  assert.equal(
    await page.getByRole('link', { name: 'LinkedIn', exact: true }).getAttribute('href'),
    'https://www.linkedin.com/in/tomasveselycze',
  );
  assert.equal(
    await page.getByRole('link', { name: 'GitHub profile @bigtcze' }).getAttribute('href'),
    'https://github.com/bigtcze',
  );
  assert.equal(await page.locator('a[href="https://github.com/bigtcze/veselytomas"]').count(), 0);
  assert.deepEqual(graph['@graph'].find((node) => node['@type'] === 'Person').sameAs, [
    'https://github.com/bigtcze',
    'https://www.linkedin.com/in/tomasveselycze',
  ]);

  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus-visible').innerText(), 'Skip to content');
  await page.keyboard.press('Enter');
  assert.ok(await page.locator('main:focus').count());

  for (const [width, height] of [
    [2560, 1440],
    [1920, 1080],
    [1440, 900],
    [768, 1024],
    [390, 844],
    [320, 640],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `Overflow at ${width}px`,
    );
    await page.evaluate(() => window.scrollTo(0, 0));
    const header = await page.getByRole('banner').boundingBox();
    const main = await page.getByRole('main').boundingBox();
    assert.ok(
      width >= 1440 ? header.x + header.width <= main.x : header.y + header.height <= main.y,
      `Layout at ${width}px`,
    );
    const profiles = page.locator('.profiles');
    const social = await profiles.boundingBox();
    assert.equal(await profiles.getByRole('link').count(), 2);
    assert.equal((await profiles.innerText()).trim(), '');
    if (width >= 1440) {
      assert.ok(Math.abs(height - social.y - social.height - 48) <= 2);
      if (width >= 1920) {
        const shell = await page.locator('.shell').boundingBox();
        assert.ok(shell.width >= 1440 && shell.width <= 1536);
        assert.ok(main.width >= 640 && main.width <= 720);
      }
    } else {
      assert.ok(social.y + social.height <= main.y);
    }
    const nav = page.getByRole('navigation');
    for (const [name, id] of [
      ['Open source', 'projects'],
      ['About', 'about'],
    ]) {
      await nav.getByRole('link', { name }).click();
      assert.equal(new URL(page.url()).hash, '#' + id);
      const heading = await page.getByRole('heading', { name, exact: true }).boundingBox();
      assert.ok(heading.y >= 0 && heading.y < height, `${name} at ${width}px`);
    }
    if (width === 1440 || width === 320) await checkAccessibility(page);
    console.log(`Home OK at ${width} × ${height}`);
  }

  assert.equal((await page.goto('/missing-page')).status(), 404);
  assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), 'noindex');
  await checkAccessibility(page);
  await page.getByRole('link', { name: 'Back to the homepage' }).click();
  assert.equal(page.url(), baseURL + '/');
  assert.deepEqual(issues, []);
  console.log('Metadata, project links, keyboard navigation, axe and 404 OK');
} finally {
  await browser?.close();
  await server.stop();
}

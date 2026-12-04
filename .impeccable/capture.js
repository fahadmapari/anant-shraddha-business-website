async (page) => {
  const out = 'e:/projects/aditya-group/.impeccable/review/';
  const base = 'http://localhost:4321';
  const still =
    'html{scrollbar-width:none}*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition-duration:0s!important;transition-delay:0s!important}';

  // Open a page the way a visitor meets it, then walk down it so that every
  // arrival and every photograph happens by itself, and come back to the top.
  // Nothing is forced. An earlier version switched the arrivals on by hand and
  // loaded every picture eagerly, and so never noticed that on the real page
  // the photographs were not arriving at all. What did not arrive is returned.
  async function open(w, h, path) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto(base + path, { waitUntil: 'load', timeout: 60000 });
    const overflowAtLoad = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await page.addStyleTag({ content: still });
    await page.evaluate(() => document.fonts.ready);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= total; y += Math.round(h * 0.6)) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(180);
    }
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 30000 }).catch(() => null);
    const arrival = await page.evaluate(async () => {
      await Promise.all([...document.images].filter((i) => i.naturalWidth).map((i) => i.decode().catch(() => null)));
      window.scrollTo(0, 0);
      return {
        notArrived: document.querySelectorAll('[data-reveal]:not(.is-in)').length,
        notLoaded: [...document.images].filter((i) => !(i.complete && i.naturalWidth)).length,
      };
    });
    await page.waitForTimeout(400);
    return { overflowAtLoad, ...arrival };
  }

  const report = [];
  const shots = [
    ['desktop-first', 1440, 900, '/', false],
    ['laptop-first', 1366, 768, '/', false],
    ['laptop-short', 1366, 650, '/', false],
    ['tablet-first', 1024, 768, '/', false],
    ['mobile-first', 390, 844, '/', false],
    ['desktop', 1440, 900, '/', true],
    ['mobile', 390, 844, '/', true],
    ['project-desktop', 1440, 900, '/anant-shraddha/', true],
    ['project-mobile', 390, 844, '/anant-shraddha/', true],
    ['past-desktop', 1440, 900, '/past-work/', true],
    ['past-mobile', 390, 844, '/past-work/', true],
    ['contact-desktop', 1440, 900, '/contact/', true],
    ['contact-mobile', 390, 844, '/contact/', true],
    ['disclaimer-desktop', 1440, 900, '/disclaimer/', true],
    ['notfound-desktop', 1440, 900, '/no-such-page/', false],
    ['full-desktop', 1440, 900, '/preview/anant-shraddha/', true],
  ];
  for (const [name, w, h, path, full] of shots) {
    const arrival = await open(w, h, path);
    const info = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      height: document.documentElement.scrollHeight,
    }));
    await page.screenshot({ path: out + name + '.png', fullPage: full });
    report.push({ name, ...info, ...arrival });
  }

  // The hero form: errors, then sent.
  await open(1440, 900, '/');
  await page.click('#hero [data-submit]');
  await page.waitForTimeout(150);
  await page.screenshot({ path: out + 'state-form-errors.png' });
  const errors = await page.$$eval('#hero .field__error:not([hidden])', (els) => els.map((e) => e.textContent));
  await page.fill('#hero-name', 'Asha Kulkarni');
  await page.fill('#hero-phone', '98200 12345');
  await page.fill('#hero-email', 'not-an-email');
  await page.check('#hero-consent');
  await page.click('#hero [data-submit]');
  await page.waitForTimeout(150);
  const emailError = await page.$$eval('#hero .field__error:not([hidden])', (els) => els.map((e) => e.textContent));
  await page.fill('#hero-email', '');
  await page.click('#hero [data-submit]');
  await page.waitForTimeout(250);
  await page.screenshot({ path: out + 'state-form-done.png' });
  const doneText = await page.$eval('#hero [data-done]', (e) => (e.hidden ? 'HIDDEN' : e.innerText));
  report.push({ name: 'form', errors, emailError, doneText });

  // Focus on a field, and the keyboard ring in the header.
  await open(1440, 900, '/');
  await page.focus('#hero-name');
  await page.locator('.hero__card').screenshot({ path: out + 'state-field-focus.png' });
  await open(1440, 900, '/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.screenshot({ path: out + 'state-focus.png', clip: { x: 0, y: 0, width: 1440, height: 110 } });

  // The header once the page has moved under it.
  await open(1440, 900, '/');
  await page.evaluate(() => window.scrollTo(0, 1500));
  await page.waitForTimeout(250);
  await page.screenshot({ path: out + 'state-header-solid.png' });

  // Close crops of each home section.
  await open(1440, 900, '/');
  await page.addStyleTag({ content: '.site-header{visibility:hidden}' });
  for (const [name, sel] of [
    ['detail-name', '#name'],
    ['detail-about', '#about'],
    ['detail-promises', '.promises'],
    ['detail-bhandup', '#bhandup'],
    ['detail-past', '.past'],
    ['detail-faq', '.faq'],
    ['detail-band', '.band'],
  ]) {
    const el = page.locator(sel).first();
    if (await el.count()) {
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      await el.screenshot({ path: out + name + '.png' });
    } else report.push({ name, missing: true });
  }

  // Phone menu open.
  await open(390, 844, '/');
  await page.click('[data-menu-btn]');
  await page.waitForTimeout(150);
  await page.screenshot({ path: out + 'state-menu.png' });

  // Past work filter.
  await open(1440, 900, '/past-work/');
  await page.click('[data-filter] button[data-city="Kalyan"]');
  await page.waitForTimeout(150);
  const visible = await page.$$eval('[data-filter-grid] [data-city]', (els) => els.filter((e) => !e.hidden).length);
  const status = await page.$eval('[data-filter-status]', (e) => e.textContent);
  report.push({ name: 'filter', visible, status });

  // Motion left on: the hero must be settled within a few seconds.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.hero__copy');
  await page.waitForTimeout(3600);
  const settled = await page.evaluate(() => {
    const copy = document.querySelector('.hero__copy h1');
    const style = getComputedStyle(copy);
    return { opacity: style.opacity, transform: style.transform };
  });
  await page.screenshot({ path: out + 'desktop-motion-settled.png' });
  report.push({ name: 'hero-settled', ...settled });

  return report;
}

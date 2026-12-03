async (page) => {
  const out = 'e:/projects/aditya-group/.impeccable/review/';
  const base = 'http://localhost:4321';
  const still =
    'html{scrollbar-width:none}*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition-duration:0s!important;transition-delay:0s!important}';

  async function open(w, h, path) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: still });
    await page.evaluate(() => {
      document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-in'));
      window.scrollTo(0, 0);
      return document.fonts.ready.then(() => true);
    });
    await page.waitForTimeout(300);
  }

  const report = [];
  const shots = [
    ['desktop-first', 1440, 900, '/', false],
    ['laptop-first', 1366, 768, '/', false],
    ['laptop-short', 1366, 650, '/', false],
    ['desktop', 1440, 900, '/', true],
    ['mobile', 390, 844, '/', true],
    ['project-desktop', 1440, 900, '/anant-shradda/', true],
    ['project-laptop-short', 1366, 650, '/anant-shradda/', false],
    ['project-mobile', 390, 844, '/anant-shradda/', true],
    ['past-desktop', 1440, 900, '/past-work/', true],
    ['contact-desktop', 1440, 900, '/contact/', true],
    ['contact-mobile', 390, 844, '/contact/', true],
    ['full-desktop', 1440, 900, '/preview/anant-shradda/', true],
  ];
  for (const [name, w, h, path, full] of shots) {
    await open(w, h, path);
    const info = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      height: document.documentElement.scrollHeight,
    }));
    await page.screenshot({ path: out + name + '.png', fullPage: full });
    report.push({ name, ...info });
  }

  // Close crops where digits carry meaning. The fixed header is hidden so it
  // does not sit across the top of a crop.
  await open(1440, 900, '/');
  await page.addStyleTag({ content: '.site-header{visibility:hidden}' });
  await page.locator('.hero .record').screenshot({ path: out + 'detail-record.png' });
  await page.locator('.band').scrollIntoViewIfNeeded();
  await page.locator('.band').screenshot({ path: out + 'detail-band.png' });
  await page.locator('.commitments').scrollIntoViewIfNeeded();
  await page.locator('.commitments').screenshot({ path: out + 'detail-commitments.png' });
  await page.locator('.past__grid').scrollIntoViewIfNeeded();
  await page.locator('.past__grid').screenshot({ path: out + 'detail-tiles.png' });

  // Form: error state, then success state.
  await open(1440, 900, '/');
  await page.click('#hero-enquire [data-submit]');
  await page.waitForTimeout(150);
  await page.screenshot({ path: out + 'state-form-errors.png', clip: { x: 900, y: 80, width: 520, height: 820 } });
  const errors = await page.$$eval('#hero-enquire .field__error:not([hidden])', (els) => els.map((e) => e.textContent));
  await page.fill('#hero-enquire-name', 'Asha Kulkarni');
  await page.fill('#hero-enquire-phone', '98200 12345');
  await page.check('#hero-enquire-consent');
  await page.click('#hero-enquire [data-submit]');
  await page.waitForTimeout(200);
  await page.screenshot({ path: out + 'state-form-done.png', clip: { x: 900, y: 80, width: 520, height: 820 } });
  const doneText = await page.$eval('#hero-enquire [data-done]', (e) => (e.hidden ? 'HIDDEN' : e.innerText));
  report.push({ name: 'form', errors, doneText });

  // The longer form on the closing band still validates its optional email.
  await page.locator('#enquire').scrollIntoViewIfNeeded();
  await page.fill('#enquire-email', 'not-an-email');
  await page.click('#enquire [data-submit]');
  await page.waitForTimeout(150);
  const bandErrors = await page.$$eval('#enquire .field__error:not([hidden])', (els) => els.map((e) => e.textContent));
  report.push({ name: 'band-form', bandErrors });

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

  // Keyboard focus ring on the first header link.
  await open(1440, 900, '/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.screenshot({ path: out + 'state-focus.png', clip: { x: 0, y: 0, width: 1440, height: 110 } });

  // Motion is on by default here: the card must be visible at the first frame.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base + '/', { waitUntil: 'commit' });
  await page.waitForSelector('#hero-enquire');
  const firstFrame = await page.evaluate(() => {
    const card = document.querySelector('.hero__form');
    const strip = document.querySelector('.hero .record');
    return {
      cardOpacity: getComputedStyle(card).opacity,
      cardAnimation: getComputedStyle(card).animationName,
      stripOpacity: getComputedStyle(strip).opacity,
    };
  });
  report.push({ name: 'first-frame', ...firstFrame });

  return report;
}

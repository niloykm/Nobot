const { chromium } = require('playwright');

async function testLive() {
  console.log("Connecting Playwright to live URL https://nobot.vercel.app...");
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  let consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.error('[LIVE ERROR]', msg.text());
      consoleErrors.push(msg.text());
    }
  });

  const response = await page.goto('https://nobot.vercel.app', { waitUntil: 'networkidle' });
  console.log(`Live HTTP Status: ${response.status()}`);

  const title = await page.title();
  console.log(`Live Page Title: ${title}`);
  if (!title.includes('NoBot')) {
    throw new Error(`Unexpected page title: ${title}`);
  }

  // 1. Verify Desktop
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(500);

  // Click Headless Scraper simulation
  console.log("Simulating Headless Scraper on production...");
  await page.click('button:has-text("2. Headless Scraper")');
  await page.waitForTimeout(400);

  const sandboxContent = await page.textContent('#sandbox');
  if (!sandboxContent.includes('403 DENIED')) {
    throw new Error('Sandbox did not display 403 DENIED on production');
  }
  console.log("Verified live sandbox simulation: 403 DENIED received.");

  // Test Quickstart Tabs
  console.log("Testing framework tabs on production...");
  await page.click('button:has-text("Node.js (Express)")');
  await page.waitForTimeout(300);
  const codeContent = await page.textContent('#quickstart');
  if (!codeContent.includes('nobot({')) {
    throw new Error('Failed to switch to Express code snippet');
  }
  console.log("Verified live quickstart framework tabs.");

  // Test Mobile Viewport (390px)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
  console.log(`Live Mobile Viewport: clientWidth=${clientWidth}, scrollWidth=${scrollWidth}`);
  if (scrollWidth > clientWidth + 2) {
    throw new Error(`Mobile overflow detected on live production: ${scrollWidth} > ${clientWidth}`);
  }

  // Take live screenshots
  await page.screenshot({ path: '/home/niloykumarmohonta/.gemini/antigravity/brain/7d5b3759-9523-496a-9d24-a9885570d20b/live-production-mobile.png' });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/home/niloykumarmohonta/.gemini/antigravity/brain/7d5b3759-9523-496a-9d24-a9885570d20b/live-production-desktop.png' });

  console.log("ALL LIVE PRODUCTION TESTS PASSED SUCCESSFULLY!");
  await browser.close();
}

testLive().catch(err => {
  console.error("Live test failed:", err);
  process.exit(1);
});

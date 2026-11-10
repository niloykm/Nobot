const { chromium } = require('playwright');
const { spawn } = require('child_process');

async function run() {
  console.log("Starting vite preview...");
  const preview = spawn('npx', ['vite', 'preview', '--port', '4173'], { stdio: 'pipe' });

  // Wait 2 seconds for server to start
  await new Promise(r => setTimeout(r, 2000));

  const browser = await chromium.launch();
  let errors = [];

  try {
    const page = await browser.newPage();

    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error('Browser console error:', msg.text());
        errors.push(msg.text());
      }
    });

    page.on('pageerror', err => {
      console.error('Page error:', err.message);
      errors.push(err.message);
    });

    console.log("Navigating to http://localhost:4173...");
    await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });

    // 1. Desktop Test (1440x900)
    await page.setViewportSize({ width: 1440, height: 900 });
    console.log("Testing 1440px Desktop layout...");
    await page.screenshot({ path: '/home/niloykumarmohonta/.gemini/antigravity/brain/7d5b3759-9523-496a-9d24-a9885570d20b/desktop-1440.png', fullPage: false });

    // Test simulation click: Headless Scraper
    console.log("Testing Headless Scraper simulation click...");
    await page.click('button:has-text("2. Headless Scraper")');
    await page.waitForTimeout(500);

    // Verify 403 status is rendered
    const statusText = await page.textContent('#sandbox');
    if (!statusText.includes('403 DENIED')) {
      throw new Error("Expected '403 DENIED' after selecting Headless Scraper");
    }
    console.log("Headless scraper simulation verified: 403 DENIED present.");

    // Test API Key Modal
    console.log("Testing API Key modal trigger...");
    await page.click('button:has-text("Get Free API Key")');
    await page.waitForTimeout(300);
    const modalText = await page.textContent('body');
    if (!modalText.includes('Provision Developer API Key')) {
      throw new Error("API Key modal failed to open");
    }
    console.log("API Key modal verified.");

    // Close modal
    await page.click('button:has-text("Done & Close")');
    await page.waitForTimeout(300);

    // 2. Tablet Test (768x1024)
    console.log("Testing 768px Tablet layout...");
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(300);
    await page.screenshot({ path: '/home/niloykumarmohonta/.gemini/antigravity/brain/7d5b3759-9523-496a-9d24-a9885570d20b/tablet-768.png', fullPage: false });

    // 3. Mobile Test (390x844)
    console.log("Testing 390px Mobile layout...");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);

    // Check horizontal overflow on mobile
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    console.log(`Mobile viewport clientWidth: ${clientWidth}, scrollWidth: ${scrollWidth}`);
    if (scrollWidth > clientWidth + 2) {
      throw new Error(`Horizontal overflow on mobile! scrollWidth=${scrollWidth}, clientWidth=${clientWidth}`);
    }
    console.log("Zero horizontal overflow verified on 390px mobile.");

    await page.screenshot({ path: '/home/niloykumarmohonta/.gemini/antigravity/brain/7d5b3759-9523-496a-9d24-a9885570d20b/mobile-390.png', fullPage: false });

    console.log("ALL SMOKE TESTS PASSED CLEANLY!");
  } finally {
    await browser.close();
    preview.kill();
  }

  if (errors.length > 0) {
    console.error("Test finished with console errors:", errors);
    process.exit(1);
  }
}

run().catch(e => {
  console.error("Test failed:", e);
  process.exit(1);
});

const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { chromium } = require("playwright");

const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;
const SCREENSHOT_DIR = process.env.SMOKE_SCREENSHOT_DIR || "";

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function checkViewportAudit(page, label) {
  const metrics = await page.evaluate(() => {
    const html = document.documentElement;
    const brokenImages = Array.from(document.querySelectorAll("img"))
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute("src") || img.alt || "unknown");

    const unlabeledInputs = Array.from(
      document.querySelectorAll("input, select, textarea")
    )
      .filter((el) => {
        if (el.type === "hidden") return false;
        const hasAriaLabel = Boolean(el.getAttribute("aria-label")?.trim());
        const hasAriaLabelledBy = Boolean(
          el.getAttribute("aria-labelledby")?.trim()
        );
        const hasTitle = Boolean(el.getAttribute("title")?.trim());
        const id = el.getAttribute("id");
        const hasExplicitLabel = id
          ? Boolean(document.querySelector(`label[for="${CSS.escape(id)}"]`))
          : false;
        const hasWrappingLabel = Boolean(el.closest("label"));
        return !(
          hasAriaLabel ||
          hasAriaLabelledBy ||
          hasTitle ||
          hasExplicitLabel ||
          hasWrappingLabel
        );
      })
      .map((el) => el.outerHTML.slice(0, 120));

    return {
      scrollWidth: html.scrollWidth,
      clientWidth: html.clientWidth,
      innerWidth: window.innerWidth,
      brokenImages,
      unlabeledInputs,
    };
  });

  if (metrics.scrollWidth !== metrics.innerWidth || metrics.scrollWidth > metrics.clientWidth) {
    throw new Error(
      `[${label}] Horizontal overflow detected: scrollWidth=${metrics.scrollWidth}, innerWidth=${metrics.innerWidth}, clientWidth=${metrics.clientWidth}`
    );
  }
  if (metrics.brokenImages.length > 0) {
    throw new Error(
      `[${label}] Broken images: ${metrics.brokenImages.join(", ")}`
    );
  }
  if (metrics.unlabeledInputs.length > 0) {
    throw new Error(
      `[${label}] Unlabeled inputs: ${metrics.unlabeledInputs.join("; ")}`
    );
  }

  console.log(
    `[${label}] OK: scrollWidth=${metrics.scrollWidth}, innerWidth=${metrics.innerWidth}, brokenImages=0, unlabeledInputs=0`
  );
}

async function run() {
  console.log("Starting vite preview...");
  const preview = spawn(
    "npx",
    ["vite", "preview", "--port", String(PORT), "--strictPort"],
    { stdio: "pipe" }
  );

  const browser = await chromium.launch();
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  try {
    await waitForServer(BASE_URL);
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });
    page.on("response", (res) => {
      if (res.status() >= 400 && res.url().startsWith(BASE_URL)) {
        failedRequests.push(`${res.status()} ${res.url()}`);
      }
    });
    page.on("requestfailed", (req) => {
      if (req.url().startsWith(BASE_URL)) {
        failedRequests.push(`FAILED ${req.url()}: ${req.failure()?.errorText || "unknown"}`);
      }
    });

    await page.goto(BASE_URL, { waitUntil: "networkidle" });

    // Check favicon link
    const faviconType = await page.getAttribute('link[rel="icon"]', "type");
    const faviconHref = await page.getAttribute('link[rel="icon"]', "href");
    if (faviconType !== "image/png" || faviconHref !== "/favicon.png") {
      throw new Error(
        `Unexpected favicon attributes: type=${faviconType}, href=${faviconHref}`
      );
    }
    const faviconRes = await page.request.get(`${BASE_URL}/favicon.png`);
    if (faviconRes.status() !== 200) {
      throw new Error(`Favicon fetch returned ${faviconRes.status()}`);
    }

    // 1. Desktop 1440x900
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(200);
    await checkViewportAudit(page, "Desktop 1440x900");

    if (SCREENSHOT_DIR) {
      fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, "desktop-1440.png"),
        fullPage: false,
      });
    }

    // Sandbox interactions: test scenarios & tabs
    await page.click('button:has-text("2. Headless Scraper")');
    await page.waitForTimeout(350);
    const scraperText = await page.textContent("#sandbox");
    if (!scraperText.includes("403 DENIED")) {
      throw new Error("Expected '403 DENIED' after selecting Headless Scraper");
    }

    await page.click('button[role="tab"]:has-text("Telemetry Signals")');
    await page.waitForTimeout(150);
    await page.click('button[role="tab"]:has-text("Evaluation Breakdown")');
    await page.waitForTimeout(150);
    await page.click('button:has-text("1. Current Browser Session")');
    await page.waitForTimeout(350);
    const liveText = await page.textContent("#sandbox");
    if (!liveText.includes("LIVE_CLIENT_PROBE") && !liveText.includes("Canvas Entropy Hash")) {
      throw new Error("Expected live browser session telemetry in sandbox");
    }

    // Test Quickstart tabs
    await page.click('#quickstart button[role="tab"]:has-text("Node.js (Express)")');
    await page.waitForTimeout(100);

    // Test Demo API Key Modal + accessible label check inside modal
    await page.click('header button:has-text("Demo API Key")');
    await page.waitForTimeout(200);
    const modalText = await page.textContent('[role="dialog"]');
    if (!modalText || !modalText.includes("Non-Functional")) {
      throw new Error("Demo API Key modal failed to open with non-functional label");
    }
    await checkViewportAudit(page, "Desktop 1440x900 + Modal");
    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, "desktop-modal.png"),
        fullPage: false,
      });
    }
    await page.click('button:has-text("Done & Close")');
    await page.waitForTimeout(200);

    // 2. Mobile 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    await checkViewportAudit(page, "Mobile 390x844");

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, "mobile-390.png"),
        fullPage: false,
      });
    }

    // 3. Reduced motion check (1440x900 and 390x844)
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(200);
    const reducedState = await page.evaluate(() => {
      const htmlStyle = getComputedStyle(document.documentElement);
      const pingDot = document.querySelector(".animate-ping");
      const pingStyle = pingDot ? getComputedStyle(pingDot) : null;
      const hiddenSections = Array.from(document.querySelectorAll("section, main, header, footer"))
        .filter((el) => parseFloat(getComputedStyle(el).opacity) === 0).length;
      return {
        scrollBehavior: htmlStyle.scrollBehavior,
        pingAnimationName: pingStyle ? pingStyle.animationName : "none",
        hiddenSections,
      };
    });
    if (reducedState.scrollBehavior !== "auto") {
      throw new Error(`Expected scroll-behavior: auto under reduced motion, got ${reducedState.scrollBehavior}`);
    }
    if (reducedState.pingAnimationName !== "none") {
      throw new Error(`Expected .animate-ping animationName 'none' under reduced motion, got ${reducedState.pingAnimationName}`);
    }
    if (reducedState.hiddenSections > 0) {
      throw new Error(`Found ${reducedState.hiddenSections} sections stranded at opacity: 0`);
    }
    await checkViewportAudit(page, "Reduced Motion 1440x900");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    await checkViewportAudit(page, "Reduced Motion 390x844");

    if (consoleErrors.length > 0 || pageErrors.length > 0 || failedRequests.length > 0) {
      throw new Error(
        JSON.stringify({ consoleErrors, pageErrors, failedRequests }, null, 2)
      );
    }

    console.log("ALL SMOKE CHECKS PASSED!");
  } finally {
    await browser.close();
    preview.kill("SIGTERM");
  }
}

run().catch((err) => {
  console.error("Smoke test failed:", err);
  process.exit(1);
});

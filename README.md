# NoBot

> Interactive Client-Side Bot-Detection & Browser Telemetry Sandbox.

NoBot is a browser-based security prototype built with React 19, Vite, and Tailwind CSS v4. It measures genuine client-side telemetry signals locally in your browser—such as `navigator.webdriver`, Canvas 2D entropy hashing, WebGL vendor/renderer strings, hardware concurrency, and pointer Shannon entropy—and compares them against simulated threat scenarios without visual CAPTCHAs or external API calls.

---

## Key Features

- **Live Browser Telemetry Probe:** Computes real Canvas 2D FNV-1a hashes, WebGL GPU/software-renderer inspection, `navigator.webdriver` detection, and pointer trajectory entropy locally in milliseconds.
- **Simulated Threat Profiles:** Interactive scenario switcher illustrating how headless Chromium/Puppeteer, credential-stuffing bursts, and spoofed HTTP clients are modeled in JSON verdict payloads.
- **Zero External Telemetry:** All signal collection and heuristic scoring run strictly inside the browser with no backend calls.
- **Conceptual Integration Blueprints:** Reference middleware and client-probe snippets for Next.js, Express, React, Fastify, FastAPI, and HTML (demonstration patterns only; no published npm/PyPI packages).
- **Accessible Dark Security UI:** Keyboard-accessible tabs, labeled controls, reduced-motion support, and responsive `390px`–`1440px` layouts.

---

## Local Development

```bash
# Clone the repository
git clone https://github.com/niloykm/Nobot.git
cd Nobot

# Install dependencies
npm install

# Run development server
npm run dev

# Run ESLint check
npm run lint

# Production build
npm run build

# Run Playwright smoke & viewport audit (against built dist/)
node scripts/smoke-test.cjs
```

---

## Tech Stack

- React 19 + JavaScript (JSX)
- Vite 6
- Tailwind CSS v4
- Lucide React icons
- Playwright (devDependency for smoke & layout verification)

---

## License

MIT

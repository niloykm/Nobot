# NOBOT ENGINEERING STANDARDS

- JavaScript & React 19: Vite + React 19 JSX architecture with ESLint (`eslint-plugin-react`, `eslint-plugin-react-hooks`) verification.
- Client-Side Telemetry Boundary: Genuine browser signals (`Canvas`, `WebGL`, `navigator`, `pointermove`) are evaluated locally with explicit fallbacks; simulated threat profiles and conceptual backend/TLS stages are clearly labeled as demos.
- Zero Horizontal Overflow: Strict viewport constraints (`max-w-7xl` container bounds, `overflow-x-hidden` on body, `scrollWidth === innerWidth` across `390px` and `1440px`).
- Accessibility & Reduced Motion: Labeled form controls, ARIA dialog/tablist semantics, and `@media (prefers-reduced-motion: reduce)` fallbacks.

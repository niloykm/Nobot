# NOBOT UI/UX DESIGN SYSTEM

## 1. Developer-First Security Aesthetic
- Palette: High-contrast technical dark theme.
  - Base: Deep zinc/neutral canvas (`#09090b` zinc-950, `#18181b` zinc-900).
  - Accents: Terminal emerald (`#10b981` emerald-500) for verified humans/system operational; crisp amber/red (`#ef4444` red-500) strictly for blocked threats; subtle sky/indigo (`#38bdf8` / `#6366f1`) for telemetry metrics.
  - Dividers: Crisp 1px borders (`border-zinc-800` / `border-white/10`).
- Geometry: Precision edges (`rounded-md` 6px for buttons and code blocks, `rounded-lg` 8px for cards). No pill-shaped `rounded-3xl` containers.

## 2. Typography & Information Density
- Headings: Crisp, tight letter-spacing (`tracking-tight font-semibold text-zinc-100`).
- Monospace Primacy: All code snippets, tokens, payload keys, IPs, and latency readings in `font-mono`.
- Spacing: 8px rhythm. Balanced padding (`py-14` to `py-20` on desktop, `py-8` on mobile) avoiding oversized empty voids.

## 3. Micro-Interactions & States
- One-click copy buttons on all code/terminal snippets with visual "Copied!" feedback.
- Interactive tabs for framework integration guides (Next.js, Express, Fastify, Python/Flask).
- Live pulse indicator on operational status badges (`relative flex h-2 w-2` with pinging green dot).

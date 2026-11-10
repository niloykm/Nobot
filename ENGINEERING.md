# NOBOT ENGINEERING STANDARDS

- Strict TypeScript: Full type-safety on all detection payload interfaces, API config types, and UI props.
- Client Boundaries: Server Components for static documentation/marketing sections; isolate `'use client'` strictly to interactive demo widgets, tabs, and copy buttons.
- Zero Horizontal Overflow: Strict viewport constraints (`max-w-6xl` or `max-w-7xl` container bounds, `overflow-x-hidden` on wrappers).
- Accessibility: Valid keyboard navigation, accessible ARIA attributes on interactive code tabs and live test buttons.

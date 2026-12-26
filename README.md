# Next.js (App Router) + Playwright + Get Snappy Example

Demonstrates visual regression testing of a Next.js App Router + Tailwind CSS v4 application using `@playwright/test` and `@get-snappy/playwright`.

## Highlights

- Multi-route App Router coverage (`/` dashboard and `/pricing`)
- Static export (`output: 'export'`) with `local_dist_dir: "out"` so `/_next/static/*` assets resolve reliably after tests exit
- Responsive desktop (`1280x720`) and mobile (`375x812`) captures
- Dark mode (`dark_mode: true`) and masked live timestamp (`[data-testid="live-clock"]`)
- Live form state serialization with `createSnap`

## Run Locally (No API Key Required)

```bash
npm install
npx get-snappy install-browsers
npm run snappy:dry-run
```

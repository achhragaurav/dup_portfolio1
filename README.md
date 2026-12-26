# Personal portfolio

Next.js App Router, TypeScript, Tailwind CSS and Framer Motion. The same page is available at `/` and `/services`. All imagery and fonts are served locally.

## Development

Use Node 22 LTS and npm. Install with `npm ci`, then run `npm run dev` and open [localhost:3000](http://localhost:3000). For production use `npm run build` followed by `npm start`.

## Personalize

- Edit `src/data/siteConfig.ts` to replace the sample name, availability, email, project total and example social profiles before publishing. The geometric AV mark is in `src/components/Header.tsx` and `src/app/icon.svg`.
- Update `src/data/services.ts` and `src/data/platforms.ts` for your offering. The index, filter counts and brief options derive from these lists. The case studies are illustrative concepts.
- Put your own artwork in `public/media/`. In `public/media/manifest.json` set the corresponding `file` to the local filename, such as `"orvel.webp"`, and update `alt`. Use transparent square art for the hero and 4:3 artwork for projects, with a little headroom for parallax. Keep each SVG fallback. A missing or null primary image uses it automatically. See [artwork notes](ARTWORK.md).
- Theme tokens live in `src/app/globals.css`. Scroll behavior follows the device motion preference. Navigation uses native anchors, so deep links work on either route.

## Inquiries

The drawer validates the form in the browser and prepares an editable email draft addressed to the configured email. The visitor sends it from their mail app or copies the text manually. No API keys, database, or third-party form service are required. The app does not store submissions.

## Verification

Use `npm run lint`, `npm run typecheck`, `npm run build`, then `npm run test:e2e`. The Playwright suite starts the production server on loopback port 3417. It uses installed Chrome by default. To run with bundled Chromium, install it using `npx playwright install chromium` and set `PLAYWRIGHT_CHANNEL=chromium` in your environment. Tests save viewport screenshots in `test-results/`.

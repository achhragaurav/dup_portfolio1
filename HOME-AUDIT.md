# Portfolio reference checklist

Audited [Home](https://ashishtewari.in/) and [Works](https://ashishtewari.in/works/). The first review covers Home. Check off sections only after visual and interaction review. Fonts, graphics, copy, identity and CV are from the reference for comparison. Confirm rights and contact destinations before publishing.

## Home /

- [ ] Loading counter, fixed navigation, Services previews, mobile menu and cursor
- [ ] Introduction billboard, responsive name, portrait sequence, profile panel and CV
- [ ] Intro statement, cursor image trail, platform chips and three columns
- [ ] Selected work stack with Samay, Orvel, Averleigh, Norholm Freight, Upwell, Stillroom and Tubwell
- [ ] Five services with row highlight and image preview
- [ ] Discover, Design, Build and Launch & grow process cards
- [ ] About portrait, biography and link
- [ ] Résumé, education, tools and CV
- [ ] Six FAQ controls and contact card
- [ ] Closing portrait and CTA
- [ ] Footer navigation, wordmark, legal links and back to top

## Home motion review on 1 January 2027

The first review missed differences during the entrance. A separate reviewer compared the production build with the live Home page in Chrome, including a fresh visit, a same-tab reload, a desktop pointer and a touch viewport. The reviewer caught the pre-hydration flash and the keyboard focus skipping the first service. Both fixes passed a second check.

### Intro timing

These are elapsed milliseconds from the first observed READY label. Each cell gives the live time followed by the local time. A frame can be sampled late when Chrome is busy. Loading time before READY depends on fonts, images and the browser's frame rate.

| Viewport | Hero starts | Cover halfway up | Cover hidden |
| --- | ---: | ---: | ---: |
| 1440 × 900 desktop | 205 / 202 | 630 / 688 | 1050 / 1052 |
| 390 × 844 touch | 240 / 181 | 626 / 606 | 1080 / 1031 |

The largest difference in this independent timing sample was 59 ms. Both sizes displayed the cover on the first sampled frame and skipped it on the next visit in the same tab. Open desktop Services, its hovered preview, the phone drawer, expanded mobile Services and the portrait after a swipe all measured below 0.001% of pixels over the RGB threshold described below. The desktop portrait still showed variation during a pointer turn. Exact frame-by-frame equivalence has not been established.

### Interaction checks

- [x] First paint, changing progress, letter weights, cover exit and same-tab replay
- [x] Header reveal, delayed desktop dropdown, initial preview, service hover and dismissal
- [x] ArrowDown starts at the first service. Escape returns focus to Services and leaves a hover-only menu open when focus is elsewhere.
- [x] Mobile menu, Services expansion, delayed collapse and horizontal portrait swipe

The local preview runs at [Home](http://127.0.0.1:3011/) on the development machine while its server is running. Open a fresh private session to see the first-visit loader again.

## Earlier Home screenshot review

The previous Home used a different design and project list. The new Home uses the reference's artwork and typefaces, with local React components and independently implemented motion. The rest of the site still uses the existing portfolio data. In particular the Works link opens the existing five-project archive. Samay and Orvel open the existing local case studies. The other five featured projects link to the reference until those pages are implemented.

Compared the production build with the live reference in Chrome on 28 December 2026. The table shows the percentage of pixels where the sum of absolute red, green and blue differences exceeded 30 on a 0–255 scale per channel. A rounded zero can include small differences. The screenshots sample settled states and do not establish frame-by-frame identity.

| Viewport | Home state | Pixels over threshold |
| --- | --- | ---: |
| 390 × 844 | Hero / open mobile menu | 0.000% / 0.000% |
| 1024 × 768 | Hero | 0.433% |
| 1440 × 900 | Hero / intro | 0.049% / 0.034% |
| 1440 × 900 | Work stack / services / hovered service | 0.000% / 0.000% / 0.000% |
| 1440 × 900 | Process / About / résumé | 0.002% / 0.000% / 0.000% |
| 1440 × 900 | Initial FAQ / second answer open | 0.229% / 0.005% |
| 1440 × 900 | Closing / footer | 0.033% / 0.011% |

For motion review, start at the top with reduced motion off. Watch the loader and letter reveal, move across the portrait, scroll through the stack, hover over a service, switch FAQ answers and focus or hover over “Write to me”. Move across the footer letters and use Back to top. On mobile, expand Services in the menu and close the drawer. Keep the checklist open for review until these sequences are approved.

## Remaining routes after approval

- [ ] /works/ — heading and count, platform and case-study filters, Grid and Index modes, project previews, footer
- [ ] /works/[slug]/ — verify each entry below. Samay includes back link, project number, hero, metadata, brief, approach, metrics, gallery, extended case study, next project and footer.
- [ ] /services/ — hero, section navigation, five pinned service panels, platform matrix, timeline, pricing, FAQ and footer
- [ ] /about/ — hero, portrait, workflow, four values, behind-the-work gallery, CTA and footer
- [ ] /contact/ — contact details, services, scope, details, review, three next steps and footer
- [ ] /privacy-policy/ — linked legal page, detailed review pending
- [ ] /terms/ — linked legal page, detailed review pending

## Project links discovered in Works

- [ ] /works/amble/
- [ ] /works/ardor/
- [ ] /works/atra/
- [ ] /works/aune/
- [ ] /works/auro/
- [ ] /works/dar-zilal/
- [ ] /works/fennick/
- [ ] /works/fettle/
- [ ] /works/halcy/
- [ ] /works/holm/
- [ ] /works/linnet/
- [ ] /works/loudwell/
- [ ] /works/oriel/
- [ ] /works/tarn/
- [ ] /works/samay/
- [ ] /works/orvel/
- [ ] /works/averleigh/
- [ ] /works/norholm-freight/
- [ ] /works/upwell/
- [ ] /works/aveline-dental/
- [ ] /works/stillroom/
- [ ] /works/parley/
- [ ] /works/ellery-kowal/
- [ ] /works/photofolio/
- [ ] /works/tubwell/
- [ ] /works/halden-roofing/
- [ ] /works/horizone/
- [ ] /works/forma/
- [ ] /works/alvara-house/
- [ ] /works/ines-calder/
- [ ] /works/wrenmoor-heath/
- [ ] /works/ironwood/
- [ ] /works/longitude-society/
- [ ] /works/meridian-ecom/
- [ ] /works/aesthica/
- [ ] /works/avara/
- [ ] /works/kingswell-law/
- [ ] /works/showin/
- [ ] /works/lumora/
- [ ] /works/agency/
- [ ] /works/green-earth/
- [ ] /works/restra/
- [ ] /works/evercraft/
- [ ] /works/future-flow/
- [ ] /works/watches/
- [ ] /works/launchfolio/

## Design measurements

Sampled 390 × 844, 1024 × 768 and 1440 × 900 CSS pixels. Reference media conditions include (width<=1180px), (width<=1020px), (width<=900px), (width<=760px), (prefers-reduced-motion:reduce), (hover:none),(pointer:coarse), (hover:hover) and (pointer:fine), (width>=901px), (width<=1000px), (hover:none), (width<=1100px), (width<=700px), (width<=1120px), (width<=1300px), (width<=1460px), (width>=901px) and (height<=780px), (width>=901px) and (aspect-ratio<=8/5), (width<=600px). Compare both sides of width boundaries, short and narrow desktop screens, touch, keyboard and reduced motion.

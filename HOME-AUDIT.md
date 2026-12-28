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

## Home review results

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

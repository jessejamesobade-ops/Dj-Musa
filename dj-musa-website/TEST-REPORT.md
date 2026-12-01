# DJ MUSA Website — Initial QA Report

Date: 1 December 2026

## Automated checks completed

- HTML structure parsed; all authored element IDs are unique.
- All in-page navigation anchors resolve to an existing section.
- All local CSS, JavaScript, image and favicon references resolve to files in the project.
- Static images include alternative text; the initially empty lightbox image receives its alt text when opened.
- All three JavaScript files pass `node --check`.
- Runtime smoke test confirms the data modules render one featured mix, two supporting mixes and four gallery photographs.
- Sitemap parses as valid XML.
- All three YouTube video IDs have the expected 11-character format.
- Authored website copy uses “Rumba” without an H.

## Not yet verified

- Full visual browser testing at multiple screen sizes could not be completed in the build environment because browser navigation was blocked by the host.
- Real-device checks for touch behaviour, image cropping, font loading and WhatsApp handoff remain required.
- Analytics collection is scaffolded but no provider is configured.
- Canonical URL, Open Graph image URL, sitemap and robots sitemap URL contain a domain placeholder until the final GitHub Pages URL or custom domain is known.
- Final social-profile, booking contact and historical copy confirmation should be done with DJ MUSA before public launch.

## Manual acceptance checklist

1. Open `index.html` locally or run `python -m http.server 8000` in this folder.
2. Check desktop width and mobile width (especially 360–390px).
3. Open the mobile menu and confirm it closes after choosing a section.
4. Open a gallery photo, use previous/next, close with the close button and Escape.
5. Click each mix and confirm the correct YouTube video loads.
6. Click WhatsApp and email booking actions and verify the destination and pre-filled message.
7. Confirm the upcoming-events area does not imply an unconfirmed event.
8. Replace all domain placeholders before final deployment.

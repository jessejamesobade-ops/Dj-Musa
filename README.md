# DJ MUSA — Official Website (Version 1)

A responsive, static one-page website built with HTML, CSS and vanilla JavaScript for GitHub Pages.

## Run locally

Open `index.html` directly, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
assets/branding/       Logo and favicon
assets/images/hero/   Hero photograph
assets/images/gallery/ Gallery photographs
assets/images/events/  Supplied event poster for future use
css/styles.css        Design system and responsive styles
js/gallery-data.js    Gallery entries and captions
js/music-data.js      YouTube mix entries
js/main.js            Navigation, rendering, lightbox and event hooks
index.html            Page structure and SEO metadata
```

## Add gallery photographs

1. Copy an optimized `.webp` image into `assets/images/gallery/`.
2. Add an entry to `js/gallery-data.js` with a unique `id`, relative `src`, useful `alt` text and `caption`.
3. Commit and push the changes.

## Update YouTube mixes

Edit `js/music-data.js`. Use the YouTube video ID (the value after `v=` in a normal YouTube URL), update title/description, and set exactly one mix to `featured: true`. The player is loaded only after a visitor clicks the thumbnail.

## Events

The upcoming-events area intentionally shows a contact prompt until a real date is confirmed. Update the venue archive only with details verified by DJ MUSA.

## Booking

Version 1 uses direct WhatsApp and email links. There is no fake enquiry form and no backend dependency.

## Analytics

A small `window.djMusaTrack()` hook queues custom event names in `window.dataLayer`; no analytics provider or tracking script is installed yet. Select and configure a provider before launch, and publish an appropriate privacy notice.

## Before publishing

- Replace `YOUR-DOMAIN.co.ke` in the canonical URL and Open Graph image URL after the domain is purchased and configured.
- Verify the social profiles and contact details with DJ MUSA before launch.
- Add a `CNAME` file only after the custom domain is purchased and DNS is configured.
- Create `sitemap.xml` with the final canonical domain.
- Check YouTube links, images and WhatsApp/email links on a real mobile device.

## Deployment

Push this folder's contents to the root of a GitHub repository, then enable GitHub Pages from the `main` branch and `/ (root)`. A later `.co.ke` domain can be connected in the repository's Pages settings.

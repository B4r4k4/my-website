# Mohammed ElMubarak, Secure AI Engineer

A one-page portfolio in a retro CRT style. A loader leads into a workshop scene, the camera dives into the CRT screen, and the scroll section shows a 3D retro computer beside four panels. Below them are selected work, a career log and contact links.

## Run locally

Any static file server works. For example:

```sh
npx serve .
```

You can also open `index.html` straight from disk, but the browser then blocks the 3D computer.

## Structure

- `index.html` holds the markup and styles.
- `main.js` runs the loader, the hero dive, scroll states, the menu, the marquee and the carousel (GSAP, Lenis, Flickity from jsDelivr).
- `scene3d.js` draws the three.js computer, its live screen, the floppy disk and the coin.
- `assets/` holds the videos (full size, plus `-960` versions for phones), stills, the model (`pc-model.js`, base64 GLB), the font, the CV and the project screenshots.
- `tools/build-artifact.cjs` builds the claude.ai version into `artifact/`.

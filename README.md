# CS2 Lineups

Static site with smoke, flash, molotov and HE lineups for the CS2 competitive maps.
It is built with React, Vite and TypeScript and needs no backend.

## Run

```
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in dist/ (works on GitHub Pages, Netlify, any host)
```

## What it does

- One tab per map (Mirage, Dust II, Inferno, Nuke, Ancient, Anubis, Train, Overpass, Vertigo).
- Filter by type, side (T or CT), site (A, Mid, B, Other) and source (your own or catalog), and search.
- Radar with throw and landing markers. Hover a card to highlight its marker.
- Lineup page with stand, aim and landing screenshots, movement and click, setpos, and a video link.
- Editor: add or edit lineups, click the radar to set the throw and landing spots, upload or paste
  (Ctrl+V) screenshots, paste the output of `getpos` from the console.
- Export and import as JSON, to back up or share with your team.
- Practice config generator (`prac.cfg`).

Your lineups are saved in the browser's localStorage. Screenshots are shrunk to 1280 px JPEG,
but storage is still about 5 MB per site, so export often.

## Catalog data

`src/data/seed.ts` is a starter catalog of common utility per map: name, throw spot, landing spot
and purpose. It has no crosshair screenshots, and the aim spots are not checked, because they
change with map updates. Every card links a YouTube search. Check the lineup in a practice
server, then edit it to add your screenshots and setpos. Your copy replaces the catalog card.

To add catalog lineups that ship with the site, add `s(...)` lines in `seed.ts`.

## Map pool

Set `pool: true` or `pool: false` in `src/data/maps.ts` to match the current Active Duty or FACEIT
pool. Maps outside the pool are listed last and dimmed.

## Radar images

The site does not include Valve's radar images. To use them, take them from your own CS2 install:

1. Open `game/csgo/pak01_dir.vpk` with [Source 2 Viewer](https://valveresourceformat.github.io/).
2. Go to `panorama/images/overheadmaps/` and export `de_<map>_radar_psd` as PNG.
3. Save it as `public/radars/de_<map>.png`, for example `public/radars/de_mirage.png`.

Without an image the radar shows a grid. Markers are stored as positions from 0 to 1, so if you
add your images later, set the spots again on those lineups.

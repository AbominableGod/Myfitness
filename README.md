# MyFitness

A lightweight, installable fitness PWA for workout logging and food tracking.

## Project files

- `index.html` — application shell
- `app.js` — core workout, cardio, food, progress, and settings logic
- `plus.js` — exercise/workout customization and extended workflows
- `style.css` — responsive dark UI
- `sw.js` — offline application cache
- `manifest.json` — PWA metadata
- `icon.svg` — application icon

## Data and backups

All personal records are stored locally in the browser using `localStorage`; this project does not upload workout or food records to a server. Download a JSON backup regularly. Import now merges records by ID/date, keeps local versions when conflicts occur, and creates a local pre-merge restore point.

## Local preview

Serve this directory from a local HTTP server (service workers require HTTP or HTTPS), then open the local address in a browser. For example:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Deployment

This is a static site and can be hosted on Vercel or another static host. Deploy only after testing the intended production build.

# Stock Count (working name)

Standalone installable web app (PWA) for counting store stock with a scanner gun or phone camera. Works offline.

- Rename: edit `APP_NAME` / `APP_SHORT` in `config.js` (one place), plus `name`/`short_name` in `manifest.webmanifest`.
- Install: open the page in Chrome on Android, menu > Add to Home screen.
- Counts stay on the device; Sync sends them to a Google Sheet via `apps-script/Code.gs` (optional) or shares a CSV. Nothing writes to the POS.
- Sync setup: create a Google Sheet, Extensions > Apps Script, paste `Code.gs`, set `SYNC_KEY`, Deploy > Web app (Execute as: me, Access: anyone), put the URL and key in `config.js`.
- Hosting: GitHub Pages (Settings > Pages > Deploy from branch, folder root); app lives in `/docs` (Pages folder /docs), custom domain via docs/CNAME.

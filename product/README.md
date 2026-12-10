# Evolved product source (Goldie and Stock Count)

Source of truth for every product page Tyler builds on claude.ai, kept in git so each change is tracked and can be rolled back. This folder is separate from the evolvedproducts.us website in the repo root. Nothing here is part of that site: do not deploy this folder to the website.

Snapshot taken Dec 10, 2026 from the live artifacts. Each file's sha256 matches the live version at that moment (see `MANIFEST.md`).

## Layout

| Path | What it is |
| --- | --- |
| `goldie/stores/omg-store.html` | **MASTER.** Goldie for OMG Store. Every other Goldie copy is derived from it. |
| `goldie/stores/sample-store.html`, `blank-template.html`, `demo-store.html` | Copies of the master (made-up Sunrise Corner Market data, blank template for new merchants, demo). |
| `goldie/shared/` | `master-palette.css` (one color scheme for all products), `gunmetal-faceplate.css`, `brand-theme.js`. |
| `goldie/archive/` | Old backups, reference only. |
| `stock-count/editions/flooring/`, `print-shop/` | Stock Count editions (add-ons on the master). Flooring also has `faceplate-dot.css`. |
| `stock-count/` web app | The standalone Stock Count PWA already lives in the `wholesalepaymentssf` repo under `stock-count/` (and Apps Script `Code.gs`). It is not duplicated here. |
| `atlas-brain/index.html` | The Atlas Brain page. |
| `tests/phone-matrix.js` | Phone-size test, 14 sizes. |
| `logos/` | Final Evolved Stock Count logo files. |

Artifact databases (the built-in dbs: stock, sales, settings, Brain rows) are NOT in git. Only page code is. Back up data separately.

## Rules (Tyler)

1. **OMG = master, update every copy.** One Goldie dashboard. Any change to the OMG page is ported to the Sample, Blank Template and Demo Store, and to every Stock Count edition that shares the code. Never leave a copy behind. Per-store settings (name, logo, suppliers, thresholds) stay per store.
2. **One color scheme.** Colors come from `goldie/shared/master-palette.css`, extracted from the live OMG page. Copy values exactly. Defaults: Gold + Dark, Vault layout opens first.
3. **Phone-size testing before every Stock Count deploy.** Run `tests/phone-matrix.js` and ship only on ALL PASS (14 sizes, 320x568 to 600x960). Show Tyler a phone-size sample first. The script stubs `/api/**`; never hit live `/api/sync` from tests (free KV list quota). The Stock Count home layout is locked; never revert it in an update.
4. **No live change without Tyler's yes.** Merging this repo changes nothing live. Deploys are separate steps.
5. **No merchant or customer data in git.** Code only.

## Change workflow

1. Edit the master (`goldie/stores/omg-store.html`) on a branch.
2. Port the change to the other copies and editions. Keep a note in the PR of which copies changed.
3. For Stock Count changes, run the phone matrix.
4. Open a PR, Tyler approves, merge.
5. Deploy (below), then update `MANIFEST.md` with the new sha256.

## Deploy

**Artifacts (Goldie, editions, Brain):** republish each file to its claude.ai artifact (slugs in `MANIFEST.md`): read the live version first, then `publish_files` / `publish_version` with the file from this folder and the live `base_version`. Republishing the master then each copy, one at a time. Public artifacts need `shared_live: public` and the artifact title on save. A merchant's own screen updates only per that store's screen-update setting.

**Stock Count website (`wholesalepaymentssf.com/stock-count/`):** Cloudflare Pages project `wholesalepaymentssf`, direct upload from the hub (main does not auto-deploy). Source is the `stock-count/` folder in the wholesalepaymentssf repo. Build the deploy folder with the stored script (`build-wp-stockcount.js <outdir> <stock-count folder>`, which downloads the exact live files from pages.dev and adds only the changes), run the phone matrix, then upload with wrangler using the stored Pages token. Never use the OMG store PC for this. To roll back, redeploy a previous Cloudflare deployment or the previous git commit.

**Rollback of an artifact:** `git revert` the commit, then republish the old file as a new version.

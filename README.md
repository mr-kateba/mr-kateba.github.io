# mr-kateba.github.io

The Nakhla tools site: https://mr-kateba.github.io

One page in Arabic and English: the nine Nakhla tools (with versions and downloads), the Nakhla launcher, about, FAQ.

- Content: `assets/app.js` (`TOOLS`, `TEXT`). Styles: `assets/site.css` (ink-and-yellow tokens at the top).
- `assets/stats.json` is rebuilt every day by `.github/workflows/stats.yml` (`tools/stats.py`).
- Short links: `/boost/`, `/get/`, `/cyber/`, `/sandbox/`, `/ai/`, `/animation/`, `/crosshair/`, `/nt/` jump to the latest release; `/win` (Boost) and `/tweak` are the PowerShell entry points for `irm … | iex`.
- `news.json` is read by the Nakhla launcher (`date`, `ar`, `en`, `url`).
- Logos, icons and the share card `assets/og-nakhla.png` come from the shared design kit (`nakhla-brand`).
- The previous tools page is kept at `/classic` (with its own copy of the old logos) and in the `classic-2026-11-24` tag.

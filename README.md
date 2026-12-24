# mr-kateba.github.io

The Nakhla tools site: https://mr-kateba.github.io

One page in Arabic and English: the seven Nakhla tools (with versions and downloads), the Nakhla launcher, about, FAQ.

- Content: `assets/app.js` (`TOOLS`, `TEXT`). Styles: `assets/site.css` (tokens at the top).
- The hero (`assets/game.js`) is a broken PC the visitor repairs with keys 1 to 7, one per tool.
- `assets/stats.json` is rebuilt every day by `.github/workflows/stats.yml` (`tools/stats.py`).
- Short links: `/get/`, `/cyber/`, `/ai/` jump to the latest release; `/boost` (also the old `/win`) and `/tweak` are the PowerShell entry points for `irm … | iex`.
- `news.json` is read by the Nakhla launcher (`date`, `ar`, `en`, `url`).
- Logos, icons and the share card `assets/og-keys.png` come from the shared design kit (`nakhla-brand`).
- The previous tools page is kept at `/classic` (with its own copy of the old logos) and in the `classic-2026-11-24` tag.

# unblockedgamesclassroom.github.io — lite classroom edition

Static site (HTML/CSS/JS only, GitHub Pages). Differentiated from unblockedgamesclassroom.com:
classroom/Chromebook/school title angle, lite catalog (100 games), unique rewritten content.
Goal: rank for classroom-intent queries without cannibalizing the .com; monitor both in GSC,
kill switch = canonical to .com or noindex if github.io steals .com queries.

## Structure
- `index.html` homepage (grid first, SEO+FAQ below)
- `games/<slug>/index.html` game pages (clean slug, no junk after slash)
- `<category>-games/` root category hubs; `games/` A-Z hub; `new-games/`, `popular-games/`
- `about/ privacy/ contact/ dmca/`, `sitemap.xml`, `robots.txt`, `404.html`
- `games.json` source of truth; `assets/site.css`, `assets/site.js` shared

## Hosting model (UBGHyper, chosen 2026-12-15)
Site repo separate from games. Game files move into project repo(s) under the org
(served at unblockedgamesclassroom.github.io/<games-repo>/<slug>/, iframe only — page URL stays clean).
All 100 games are <=20MB each (total ~560.7MB) so they fit one project repo under the 1GB Pages limit.
Large games stay on R2/VPS. Until the move, iframes point at assets.unblockedgamesclassroom.com (TODO comment in each game page).

## Daily 2-game add
1. Pick next 2 games by demand from the .com catalog, prefer <=20MB.
2. Add entries to `games.json` (slug, title, category, tags, size, iframe_src, thumbnail, added date).
3. Generate `games/<slug>/index.html` with unique content, controls, FAQ, schema, similar games.
4. Add cards to homepage New shelf, `/new-games/`, its category hub and `/games/` A-Z.
5. Append URLs to `sitemap.xml` with honest lastmod; verify internal links.
6. One commit/push; verify live + indexable; check GSC for cannibalization weekly.

Thumbnail pattern (fixed 2026-12-15): mirror games use `https://assets.unblockedgamesclassroom.com/games/mirror/<slug>/catalog-cover.webp` (= .com `thumb_url()` = `game_src()` + `catalog-cover.webp`); only non-mirror editorial games use `/assets/img/games/<slug>.webp`. Card images carry an inline SVG gradient+initials onerror fallback so a missing cover never leaves a blank card.

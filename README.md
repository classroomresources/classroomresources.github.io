# classroomresources.github.io — lite classroom edition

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
(served at classroomresources.github.io/<games-repo>/<slug>/, iframe only — page URL stays clean).
All 100 games are <=20MB each (total ~560.7MB) so they fit one project repo under the 1GB Pages limit.
Large games stay on R2/VPS. Until the move, iframes point at assets.unblockedgamesclassroom.com (TODO comment in each game page).

## Daily 2-game add
1. Pick next 2 games by demand from the .com catalog, prefer <=20MB.
2. Add entries to `games.json` (slug, title, category, tags, size, iframe_src, thumbnail, added date).
3. Generate `games/<slug>/index.html` with unique content, controls, FAQ, schema, similar games.
4. Add cards to homepage New shelf, `/new-games/`, its category hub and `/games/` A-Z.
5. Append URLs to `sitemap.xml` with honest lastmod; verify internal links.
6. One commit/push; verify live + indexable; check GSC for cannibalization weekly.

Thumbnails self-hosted since 2026-12-15: all 100 covers live in `assets/img/games/<slug>.webp`
(downloaded from assets.unblockedgamesclassroom.com, re-encoded WebP q80, metadata stripped,
native resolution kept — 94 are >=480px wide, 6 editorial covers are 384x240). Card/og:image
srcs point at the self-hosted path; `games.json` `thumbnail` = self-hosted path,
`thumbnail_source` = original assets-host URL. Daily adds: download cover, optimize the same
way, commit it with the page — never hotlink thumbnails. Card images keep the inline SVG
gradient+initials onerror fallback. Note: jelly-drift, apes-vs-helium, melon-sandbox had no
cover on the assets host (404 on every pattern); on 2026-12-15 their generated initials art was
replaced with real gameplay screenshots (640x400 WebP q80), sources for provenance:
jelly-drift https://apptopia.com/google-play/app/com.Dani.JellyDrift/about ·
apes-vs-helium https://mdtowerz.itch.io/apesvshelium ·
melon-sandbox https://sekaiapp.com/play/store-1c2393da
Run 3 thumbnail is referenced as run-3.webp?v=2 (old cached 404 triggered the fallback).
Supercar Battle cover was a wrong logo image; replaced 2026-12-15 with real Supercar Battle 3D gameplay screenshot (640x400 WebP q80, referenced as supercar-battle.webp?v=2), source for provenance: https://playhop.com/kk/best-online-browser-games

Header/footer (2026-12-15): sticky header with 3D gradient SVG icon tiles (logo + 9 category
pills, no emoji/external icons), search kept; multi-column footer (brand+trust points,
Categories, Popular Games top 8, Company/legal, disclaimer, copyright bar) on all 115 pages.

Daily add 2026-12-15: Aground (action, req_7d 4187) + 1v1.LOL
(multiplayer, req_7d 2450) — highest-demand classroom-safe games not in
the catalog (skipped horror/obscure wrappers above them). Game files in
classroom-games repo, iframes /classroom-games/<slug>/. Covers are the
real catalog covers from the R2 mirror, re-encoded WebP q80 480x300.
Catalog now 102 games. EN + ES + en-GB + en-AU pages/hubs/home/sitemap
updated together; agent files regenerated.

Daily add 2026-12-16: Temple Run 2/Spelunky (req_7d 1444/852) and then
Real Car Driving (457) all stalled on their GitHub copies in browser
play-tests, so none were published. Final pair: Brotato (action, req_7d
523, play-verified arena gameplay on GitHub) + Wacky Flip (action,
req_7d 373), game files in classroom-games. Brotato catalog cover was a
menu screen, replaced with real gameplay screenshot, source
https://finalboss.io/game/brotato (image
https://images.igdb.com/igdb/image/upload/t_1080p/scgrj1.jpg); Wacky
Flip cover is the real catalog gameplay cover. Covers WebP 480x300 +
320w. Catalog now 104 games. EN + ES + en-GB + en-AU pages/hubs/home/
sitemap/agent files updated together; footer count fixed to 104
everywhere; copy entries in games-5.json (incl. polybranch/aground/
1v1-lol, hollow-knight removed from copy).

Daily add 2026-12-17: Basket Bros (sports, req_7d 4116) + Geometry Dash Lite
(action, req_7d 423), game files in classroom-games, iframes
/classroom-games/<slug>/. Jumbo Mario skipped (stub cch). Basket Bros cover is
the real catalog gameplay cover; Geometry Dash Lite catalog cover was a logo,
replaced with real gameplay screenshot, source https://iogames.onl/geometry-dash-lite.
Covers WebP 480x300 + 320w. Catalog now 106 games. EN + ES + es-MX + en-GB +
en-AU pages/hubs/home/sitemap/agent files updated together; footer count 106
everywhere; copy entries in games-5.json files.

Daily add 2026-12-18: Wave Rider (action, req_7d 340) + Bouncy
Basketball (sports, req_7d 339), game files in new classroom-games-2 repo
(classroom-games near ~800MB target), iframes /classroom-games-2/<slug>/.
Highway Traffic (339) domain-locked on github.io, not published. Superbike
(373) skipped: player input unverified. Car vs Police / Brawl Stars /
Spaceflight skipped: crawler captures almost no files. Covers are the real
catalog gameplay covers, WebP 480x300 + 320w. Catalog now 108 games.
EN + ES + es-MX + en-GB + en-AU pages/hubs/home/sitemap/agent files updated
together; footer count 108 everywhere; copy in games-5.json files.

Daily add 2026-12-19: Traffic Jam 3D (racing, req_7d 316) + Bloxorz
(puzzle, req_7d 270), game files in classroom-games-2, iframes
/classroom-games-2/<slug>/. Sandbox stalled at full loading bar, Oops No
Brakes black screen, 8 Ball Pool Ruffle wasm chunk missing, Boat Racing
stuck at 97%, Chicken Royale missing Unity data part0, Madalin Stunt Cars 2
stalled near-full bar — none published. Escape Road 3/Bus Simulator/Search
for the Needle skipped: 100MB+ total. Covers are the real catalog covers,
WebP 480x300 + 320w. Catalog now 110 games. EN + ES + es-MX + en-GB + en-AU
pages/hubs/home/sitemap/agent files updated together; footer count 110
everywhere; copy in games-5.json files.

Daily add 2026-12-20: Top Speed 3D (racing, req_7d 351) + Rocket
Soccer Derby (sports, req_7d 257), game files in classroom-games-2,
iframes /classroom-games-2/<slug>/. Super Star Car blank white page,
2 Minute Football stalled at 0%, Burrito Bison 3 belt-splash stall,
Raccoon Racing Ruffle wasm missing - none published. Covers are the
real catalog covers, WebP 480x300 + 320w. Catalog now 112 games.
EN + ES + es-MX + en-GB + en-AU pages/hubs/home/sitemap/agent files
updated together; footer count 112 everywhere; copy in games-5.json
files.

Daily add 2026-12-21: Super Liquid Soccer (sports, req_7d 223) +
Scrap Metal 3 (racing, req_7d 204), game files in classroom-games-2,
iframes /classroom-games-2/<slug>/. Funny Puzzles + Golf Orbit Unity
gzip parse errors, Real Pool 3D + Car Ball 3D + MX Offroad splash/
loading stalls, Basketball Legends + Stunt Dirt Bike + Bloons TD 5 +
Red Ball Ruffle wasm missing, Escape Road input unresponsive - none
published. Covers are the real catalog gameplay covers, WebP 480x300
+ 320w. Catalog now 114 games. EN + ES + es-MX + en-GB + en-AU pages/
hubs/home/sitemap/agent files updated together; footer count 114
everywhere; copy in games-5.json files.

Daily add 2026-12-22: 3Dash Level Editor (action, req_7d 285) +
Top Speed Racing 3D (racing, req_7d 232), game files in new
classroom-games-3 repo (classroom-games-2 passed ~800MB target),
iframes /classroom-games-3/<slug>/. Plants vs Zombies Fusion splash
stall, City Smash loading 0.00%, Survival Race black screen, Where
The Water Flows loading stall - none published. 3Dash catalog cover
was a menu icon, replaced with real gameplay screenshot, source
https://www.gamezebo.com/news/3dash/ ; Top Speed Racing 3D cover is
the real catalog gameplay cover. Covers WebP 480x300 + 320w. Catalog
now 116 games. EN + ES + es-MX + en-GB + en-AU pages/hubs/home/
sitemap/agent files updated together; footer count 116 everywhere;
copy in games-5.json files.

Daily add 2026-12-23: 9007199254740992 (puzzle, req_7d 272) +
Flappy Bird Multiplayer (multiplayer, req_7d 193), game files in
classroom-games-3, iframes /classroom-games-3/<slug>/. Dice a Million
black screen, Flying Gorilla loading stall, Rooftop Run loader
unresponsive, Break It All Unity framework parse error - none
published. Covers are the real catalog covers, WebP 480x300 + 320w.
Catalog now 118 games. EN + ES + es-MX + en-GB + en-AU pages/hubs/
home/sitemap/agent files updated together; footer count 118
everywhere; copy in games-5.json files.

Daily add 2026-12-24: Elemental Masters (action, req_7d 174) +
Adrenaline Challenge (racing, req_7d 173), game files in
classroom-games-3, iframes /classroom-games-3/<slug>/. Kingdom Rush +
Johnny Upgrade Ruffle wasm missing, Meteor 60 Seconds blank white,
Force Race splash stall - none published. Covers are the real catalog
covers, WebP 480x300 + 320w. Catalog now 120 games. EN + ES + es-MX +
en-GB + en-AU pages/hubs/home/sitemap/agent files updated together;
footer count 120 everywhere; copy in games-5.json files.

Daily add 2026-12-25: Traffic Tour (racing, req_7d 163) + Push the Square (puzzle, req_7d 124), game files in new classroom-games-4 repo (classroom-games-3 at ~798.6MB), iframes /classroom-games-4/<slug>/. Red Ball 4 + Dragon Ball Devolution + 1 on 1 Basketball + 4 Wheel Madness Ruffle wasm missing, Telekinesis Quest splash stall, Football Blast loading stall, Car Parking Challenge movement unverified, Ping Pong Chaos menu error - none published. Covers are the real catalog covers, WebP 480x300 + 320w. Catalog now 122 games. EN + ES + es-MX + en-GB + en-AU pages/hubs/home/sitemap/agent files updated together; footer count 122 everywhere; copy in games-5.json files.

Daily add 2026-12-26: Blocky World (puzzle/sandbox, 40.6MB) + Blocky Snakes (multiplayer, 11.3MB), game files already in classroom-games-4 from 2026-12-25 backup-candidate batch, iframes /classroom-games-4/<slug>/. Both play-verified to real gameplay 2026-12-26 (Blocky World walk/fly/inventory; Blocky Snakes mouse-steered arena run). req_7d was not recorded for these backup candidates, stored as 0, not invented. Covers are the real catalog covers, WebP 480x300 + 320w. Catalog now 124 games. EN + ES + es-MX + en-GB + en-AU pages/hubs/home/sitemap/agent files updated together; footer count 124 everywhere; copy in games-5.json files.

Daily add 2026-12-27: Stack (puzzle, 0.8MB) + Woodoku (puzzle, 0.05MB), game files in classroom-games-4, iframes /classroom-games-4/<slug>/. Both play-verified to real gameplay 2026-12-27 (Stack click/Space block placement + restart; Woodoku drag-and-drop placement, score 0->10). Tube Jumpers also play-verified, held as spare. Not published: Drift Hunters Unity RangeError, Happy Wheels/Awesome Tanks 2 Ruffle wasm missing, Angry Birds 2/Basket Battle Unity 0% stall, Solar Smash loading overlay, Pac-Man loading stall, Minesweeper Plus 404, Archery World Tour black screen, Escape Road 2 full-bar stall, Slope Plus Unity crash, 2048 Snake loading stall. req_7d not recorded, stored 0. Covers are the real catalog covers, WebP 480x300 + 320w. Catalog now 126 games. EN + ES + es-MX + en-GB + en-AU pages/hubs/home/sitemap/agent files updated together; footer count 126 everywhere; copy in games-5.json files.

Daily add 2026-12-28: Tube Jumpers (2-player, 6.3MB) + Core Ball (puzzle, 0.03MB), game files in classroom-games-4, iframes /classroom-games-4/<slug>/. Both play-verified to real gameplay 2026-12-28 (Tube Jumpers 2P W/I ready-up, towed tubes, distance 0->13m; Core Ball click-to-shoot pins 8 and 7 stuck, queue advanced, collision red-flash reset). Candidates also hosted in classroom-games-4 for later days: sandbox, achievement-unlocked-3, elastic-face, bit-planes, exo (not yet play-tested/published). req_7d not recorded, stored 0. Covers are the real catalog covers, WebP 480x300 + 320w. Catalog now 128 games. EN + ES + es-MX + en-GB + en-AU pages/hubs/home/sitemap/agent files updated together; footer count 128 everywhere; copy in games-5.json files.

Daily add 2026-12-29: Bit Planes (multiplayer, 0.26MB) + Exo (action, 0.09MB), game files in classroom-games-4, iframes /classroom-games-4/<slug>/. Both play-verified to real gameplay 2026-12-29 (Bit Planes Start into live match, leaderboard/kill feed, A/D steering + mouse shoot, shot down once; Exo CLICK HERE TO PLAY, HUD next wave 60/minerals 50, tutorial advanced, mouse/W-D pan). Not published: Sandbox splash stall + portal tiles behind splash, Achievement Unlocked 3 Ruffle wasm error. Elastic Face play-verified, held as spare. req_7d not recorded, stored 0. Covers are the real catalog covers, WebP 480x300 + 320w. Catalog now 130 games. EN + ES + es-MX + en-GB + en-AU pages/hubs/home/sitemap/agent files updated together; footer count 130 everywhere; copy in games-5.json files.

Daily add 2026-12-30: Elastic Face (puzzle, 0.54MB) + Helicopter (action, 6.73MB), game files in classroom-games-4, iframes /classroom-games-4/<slug>/. Both play-verified to real gameplay 2026-12-30 (Elastic Face drag cheek stretch/wobble recoil, Quality High accepted; Helicopter CLICK TO START, hold-climb/release-sink, Distance 0->24, crash reset keeping Best 24). Not published: High Heels splash stall. Google Feud play-verified, held as spare. Candidates also hosted: spacebar-clicker, hex-empire (not yet play-tested/published). req_7d not recorded, stored 0. Covers are the real catalog covers, WebP 480x300 + 320w. Catalog now 132 games. EN + ES + es-MX + en-GB + en-AU pages/hubs/home/sitemap/agent files updated together; footer count 132 everywhere; copy in games-5.json files.

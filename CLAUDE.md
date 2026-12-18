# Scituate Electrical website

Residential-only electrician based in Scituate, MA. Nothing on the site may suggest commercial work, including photos. Business context, design rules, and research live in `~/Developer/jake-os/scituate-electrical-agent/` (start with `AGENT.md` and `brand/DESIGN.md`). Process lives in `~/Developer/jake-os/website-agent/AGENT.md`.

## Facts
- Business facts and contact details: `src/site.ts`. Null values are hidden on the site. Never fill them with guesses.
- Service pages are generated from `src/services.ts` (one page per keyword cluster).

## Keyword map
| Page | Primary keyword | Secondary |
|---|---|---|
| / | electrician Scituate MA | electrician near me South Shore, Scituate electrical contractor |
| /panel-upgrades/ | panel upgrade Scituate MA | 200 amp service upgrade, fuse box replacement, Federal Pacific panel replacement |
| /generators/ | generator installation Scituate MA | standby generator South Shore, generator inlet interlock |
| /ev-chargers/ | EV charger installation Scituate MA | level 2 charger install, Tesla wall connector install |
| /old-house-wiring/ | knob and tube replacement Scituate | rewiring old house Massachusetts, two-prong outlets |
| /lighting/ | lighting installation Scituate MA | recessed lighting install, dock lighting |
| /heat-pumps/ | heat pump electrician Scituate MA | mini split wiring, heat pump disconnect, panel for heat pump |
| /service-area/ | electrician near Scituate / South Shore | electrician Cohasset MA, electrician Marshfield MA, Hingham, Hull, Norwell, Duxbury |
| /remodels/ | electrician for remodel Scituate MA | kitchen remodel electrician, addition wiring, basement finishing electrician |
| /safety-upgrades/ | smoke detector installation Scituate MA | hardwired smoke alarms, CO alarm, 26F smoke inspection, whole house surge protector |
| /repairs/ | electrical repair Scituate MA | storm damage service mast repair, breaker keeps tripping |

## Next pages (BOFU first)
Town pages only once there's real local work to show (Cohasset, Marshfield, Hingham, Norwell). No thin doorway pages.

## Links
- Repo: https://github.com/jo2792-netizen/Scituate-Electrical (push over SSH as jo2792-netizen)
- Vercel: Jake's account jo2792-netizen, team Student (student-de54), project `scituate-electrical` → https://scituate-electrical.vercel.app. GitHub is connected: pushing to `main` deploys. Manual deploy: `npx vercel --prod --scope student-de54 --global-config ~/.vercel-jo2792` (separate CLI login so South Shore Lighting's login stays intact).

## AEO files and SEO audit
- `integrations/agent-files.mjs` writes `/llms.txt`, `/llms-full.txt`, and a `.md` twin of every page at build time (from the built HTML). New pages are picked up automatically; add them to the `order` list in `astro.config.mjs` to control their position.
- `scripts/seo-audit.py` re-implements the deterministic rules from github.com/citeworthyio/seo-agent (titles, descriptions, canonicals, og:image, sitemap, robots AI-crawler policy, llms.txt, AI user-agent access). Run it after deploys: `python3 -I scripts/seo-audit.py https://scituate-electrical.vercel.app`. Target: 0 findings.

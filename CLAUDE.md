# CLAUDE.md

Personal portfolio of Zahi Chemaly (senior software engineer), live at https://zahichemaly.github.io.
GitHub Pages builds it from `master` with its default Jekyll step, which only copies the files: there is no front matter, no Liquid and no Actions workflow.

## Hard rules

- **No build step.** Plain HTML, CSS and vanilla JS. No frameworks, npm or bundlers. The only external resource is Google Fonts.
- **Never touch the verification files:** `.well-known/microsoft-identity-association.json` (Microsoft publisher verification for Syncer), `google587f908eff544c1f.html` (Google Search Console), and the `include` line in `_config.yml` that publishes `.well-known`.
- **Keep the design.** Dark theme, orange/amber/lime accents, current fonts and layout, unless the user asks for a change.
- **The avatar loads live from GitHub** by account id: `https://avatars.githubusercontent.com/u/41119320?v=4&s=…`. That way a new GitHub profile picture shows up with no deploy. `assets/img/avatar.png` is only the `onerror` fallback. Don't switch back to the local file.
- **The hero portrait is a separate, local illustration** (`assets/img/portrait-520.webp` and `portrait-1000.webp`, transparent background). It does not follow the GitHub picture; to change it, replace both sizes and keep the transparency. **It is currently hidden by choice:** its `<figure>` in `index.html` and its `.hero-portrait` CSS are commented out. Keep the files. The hero's right column shows the terminal mark instead (see below). To bring the portrait back, uncomment the figure and its CSS, remove `.hero-mark`, and set `.hero-inner` back to the columns noted in its comment.
- **The hero's terminal mark** (`.hero-mark` in `index.html`) is the favicon drawn large as inline SVG: orange `>` and a lime cursor that blinks with the shared `caret` keyframes. Keep it in step with `favicon.svg`. On phones it shrinks to 84px above the status chip.
- **Don't invent facts.** Roles, companies, dates, numbers and bio claims come from the user. The site is projects-first by choice (no work-history timeline unless asked).
- **Keep the live data live.** Don't hard-code star counts, stats, release versions, languages, archive rows or activity, and don't add static fallback numbers for them (see below).

## Where things live

| Path | What |
| --- | --- |
| `assets/js/data.js` | **Content:** projects (bento cards), the archive `hide` list, filters, language colors |
| `index.html` | Page structure and fixed copy: hero, toolbox chips, About bio, contact, meta/OG tags, shared SVG gradients |
| `assets/js/main.js` | Rendering, `ART` illustrations, hero dot field, filters, reveal animations, live GitHub data, command menu (Ctrl/⌘+K or `/`) |
| `assets/css/style.css` | All styles. Design tokens in `:root` at the top |
| `404.html` | Self-contained not-found page (absolute `/assets/...` paths) |
| `assets/img/` | `favicon.svg` (terminal prompt: orange `>` and lime `_` cursor), the fallback avatar and the hero portrait (`portrait-520/1000.webp`) |

### Project cards (`data.js` → `projects`)

Required: `repo` (repo name under `zahichemaly`), `name`, `size`, `art`, `cats`. Stars, language, description, topics and homepage come from GitHub.

Optional: `desc` and `tags` (your own wording; without them the card shows the GitHub description and topics), `lang` (only to override GitHub's primary language, as on the healthcare card where GitHub says Shell), `release: true` (shows the latest release tag; costs one API call per card, so keep it rare), `badge`, `badgeWarm`, `highlights`, `links`. A repo with a homepage on GitHub gets a "Website" button automatically.

- `size`: `"xl"` (2×2), `"tall"` (1×2), `"wide"` (2×1) or `""` (1×1). The desktop grid has 4 columns with `grid-auto-flow: dense`. **Order matters.** The current order tiles a clean 4×4: xl, tall, 1, 1, wide, 1, 1, 1, 1, wide. When adding or removing cards, re-check that the desktop grid has no holes.
- `art`: a key of `ART` in `main.js` (`syncer`, `phone`, `layers`, `calendar`, `chain`, `logs`, `pipeline`, `git`, `network`, `chat`). New art is inline SVG using the CSS classes `.s` (gradient stroke), `.d` (dim stroke), `.f` (dim fill), `.node`, `.fl`/`.fo` (lime/orange fill), `.hl-path`, `.wire` (animated dashes) and `.packet-l`/`.packet-o`. The shared gradients `#g-accent` and `#g-c1`…`#g-c4` are defined in the hidden `<svg>` at the top of `index.html`.
- `cats`: ids from `filters` (`mobile`, `backend`, `tools`, `research`). Filter counts are computed.

### Archive (`data.js` → `hide`)

The archive builds itself: every original public repo that isn't a card or in `hide`, newest push first, with its GitHub name, description (leading emoji removed) and language. New repos show up on their own. To keep one off the site, add it to `hide`.

## Live data (fetched on every visit, `gh()` in `main.js`)

One call to `/users/zahichemaly/repos` feeds the card stars, languages, descriptions, topics and Website buttons, the archive, the About stats (repos, stars, languages; years is computed from `githubSince`) and the Toolbox language bar. Cards with `release: true` add one `/releases/latest` call each (it skips pre-releases); today only Syncer. `/events/public` feeds the terminal activity and the hero "Latest push" chip.
Responses are cached in `sessionStorage` for 10 minutes (keys start with `gh:v2:`; bump the prefix if the stored shape changes). The unauthenticated GitHub API allows 60 requests per hour per visitor IP; the page uses 3.
There are no static fallback numbers. If GitHub doesn't answer, the stats show "–", the language bar stays an empty track, stars, the release badge and GitHub-sourced card text stay hidden, the archive is hidden, and the hero chip keeps its static text from `index.html`.

## Gotchas already hit (don't reintroduce)

- `.nav` is `position: fixed; left: 50%`, so it needs `width: max-content`. Without it, the nav is squeezed to half the viewport and the logo label overlaps the links.
- At ≤720px the bento is one column. `.card.xl`, `.card.tall` and `.card.wide` must reset `grid-column`/`grid-row` there, or the grid spawns implicit columns and the cards collapse.
- Revealed elements lose their `.reveal` class after animating so hover effects aren't slowed by the reveal transition. Keep that behaviour.
- A gradient stroke (`.s`) on a single perfectly straight horizontal or vertical path renders nothing (zero-height bounding box). Combine it with other segments or use `.d`.
- The hero is a two-column grid (`.hero-inner`: copy `1fr`, terminal mark `auto` at 200–340px). `.hero-title .line` clips overflow for the reveal, so the copy column must stay wider than "Chemaly" (about 3.8em of the title size) at every width, or the name gets cut off. Re-check at 768 and 1680 if you change the columns or the title size.
- Screenshots of a hidden or background browser pane can freeze mid intro-animation (blank or blurry hero). Check computed styles before calling it a bug.

## Preview, check, deploy

1. Preview from the repo root: `python -m http.server 8080` (Node isn't installed), then open http://localhost:8080.
2. Check at 375, 768 and 1440 widths: no horizontal scroll, no console errors, and the filters and command menu work.
3. Work on a branch and check it on the local server. Pushing to `master` changes the live site, so fast-forward merge to `master` and push only after the user approves the local preview. GitHub Pages is live within about a minute. Verify with `curl -s https://zahichemaly.github.io/ | grep "<title>"` and confirm `/.well-known/microsoft-identity-association.json` still returns 200.

## Copy style

Short, concrete and plain. Describe what a project does and why it's interesting, without hype words. Match the tone already on the page.

These were removed on purpose as signs of generated, template-looking copy. Don't bring them back:

- Italic, serif or gradient accent words in headings. Headings are plain section names (Projects, Toolbox, About, Contact), with no numbered labels above them.
- Bolded keywords inside paragraphs.
- The same sentence in two places, rotating words, tagline fragments under headings, and stock phrases ("at a glance", "dig into", "building blocks", "tools I wish existed", "talk shop").
- Long "X: a, b and c" colon lists in descriptions.
- Fake live signals ("Online", pulsing "live" labels on static or cached content) and fake window chrome.
- Decorative effects: film grain, cursor glow, blurred orbs, magnetic buttons, card tilt, text scramble, count-up numbers, the tech marquee and rotating badges.
- Calling the site "hand-written". It was built with Claude; say "no framework, no build step" instead.

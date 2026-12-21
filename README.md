# zahichemaly.github.io

Personal portfolio of Zahi Chemaly, live at **https://zahichemaly.github.io**.

Plain HTML, CSS and vanilla JavaScript. No framework and no build step: GitHub Pages serves the files as they are.

## What's inside

| Path | What it is |
| --- | --- |
| `index.html` | The page: hero, work, toolbox, about, contact |
| `assets/js/data.js` | **The content.** Project cards, repos to hide from the archive, and filters. Edit this to change what the site shows |
| `assets/js/main.js` | Rendering, animations, the interactive hero, live GitHub data, the command menu |
| `assets/css/style.css` | All styles. Colors and fonts are tokens at the top of the file |
| `assets/img/` | Favicon, plus a saved copy of the avatar used only if GitHub's can't load. The avatar itself loads live from GitHub, so changing your GitHub profile picture updates the site. The illustrated portrait for the hero (`portrait-*.webp`) is a separate file you replace by hand; it's hidden for now (commented out in `index.html` and `style.css`), and the hero shows a large, animated version of the favicon instead |
| `404.html` | Custom not-found page |
| `.well-known/`, `google*.html`, `_config.yml` | Domain verification files. Keep them |

## Features

- Interactive dot-field hero that reacts to the cursor (pauses when off-screen, static with reduced motion)
- Bento project grid with filters and cursor spotlight borders
- Live data from the public GitHub API: star counts, languages, descriptions, topics and website links on cards, the archive of other repos, repo and language stats, latest release and recent activity (cached for 10 minutes per visit)
- Command menu: press `Ctrl K`, `⌘ K` or `/`
- Responsive down to small phones, keyboard accessible, honours `prefers-reduced-motion`

## Editing

- **Add or change a project:** add an entry to `projects` in `assets/js/data.js` with `repo`, `name`, `size`, `art` and `cats`. `size` controls the bento tile (`xl`, `tall`, `wide` or empty), `art` picks one of the illustrations defined in `ART` in `main.js`, and `cats` puts it under filters. The description, tags and language come from GitHub unless you set `desc`, `tags` or `lang`.
- **The archive** lists every other original public repo automatically. Add a repo name to `hide` in `data.js` to leave it out.
- **Change the bio:** edit the About section in `index.html`.
- **Change colors:** edit `--orange`, `--amber` and `--lime` at the top of `style.css`.

## Run locally

```bash
python -m http.server 8080
```

Then open http://localhost:8080.

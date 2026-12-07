# Shiza Designs

Shiza Akhtar's product design portfolio, live at **https://shiza-designs.vercel.app**

Plain HTML, CSS and JavaScript. No build step, no packages to install.

## Editing

1. **Get the latest first.** Pull before you start (GitHub Desktop: Fetch origin, then Pull).
2. **Preview.** Open the folder in Claude Code and ask it to start the preview. The site opens in the browser pane at `localhost:4321`.
   Without Claude Code, run `python3 -m http.server 4321` in this folder and open http://localhost:4321.
3. **Make changes** and check them in the preview.
4. **Publish.** Commit, pull again, then push to `main`. Vercel puts it live in about 30 seconds.

## What's where

| File | What it is |
|---|---|
| `index.html` | The whole site: home, About, Art and every project page |
| `styles.css` | All styles |
| `app.js` | Scroll animations and interactions |
| `resume.html` | The CV page (`Shiza-Akhtar-Resume.pdf` is the download) |
| `assets/` | Images, logos, project screenshots and artwork |

## Working together

- Pushing to `main` updates the live site immediately, so check the preview first.
- Pull before you start and again before you push, and commit in small pieces.
- If git reports a conflict, compare both versions before choosing. Never force-push.
- After editing `styles.css` or `app.js`, bump their `?v=` numbers in `index.html` and `resume.html` so browsers load the new files.
- Project rules (anonymised pages, house style, no invented facts) are in `CLAUDE.md`.

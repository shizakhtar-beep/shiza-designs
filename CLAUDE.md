# Shiza Designs portfolio

Shiza Akhtar's portfolio, live at https://shiza-designs.vercel.app. It is plain HTML, CSS and JavaScript with no build step and no packages.

## Files

- `index.html`: the whole site, one page. The home view has a profile card and folder tabs (Work, About, playground, Art). Every project is a `.case-page` overlay opened by hash routing (`#campuscloud`, `#wellread` and so on), with side tabs that use `data-target`.
- `styles.css`: all styles. Many blocks are appended near the end, so search for a class before adding a new rule; a later rule may already override yours.
- `app.js`: scroll reveals, the pin and tape on the profile card, and the playground animations.
- `resume.html`: the CV as a page. `Shiza-Akhtar-Resume.pdf` is the download, and it is Shiza's own file: don't regenerate it.
- `assets/`: images. Project screenshots are in `assets/projects/`, playground pieces in `assets/play/`, artwork in `assets/art/`.

## Preview

Start the `site` configuration in `.claude/launch.json`. It serves this folder at http://localhost:4321 in the browser pane. Check every visual change there before committing.

If the preview server can't read the folder (an `EPERM` or `getcwd` error), macOS is blocking access to Desktop or Documents. Move the clone somewhere like `~/Developer` and open it from there.

## Rules

- **Bump the version stamps after every CSS or JS edit.** `index.html` and `resume.html` load `styles.css?v=…` and `app.js?v=…`. Change both stamps in both files to the same new value, or browsers keep the old files. When an image is replaced under the same name, add or bump `?v=` on its `src` too.
- **Keep the CSS charset line.** `styles.css` starts with `@charset "UTF-8";`. Write symbols in CSS `content:` as escapes (`\2713`, `\2192`), not literal characters.
- **Never invent facts.** No made-up metrics, decisions, responsibilities or outcomes. If something is unknown, ask Shiza or leave a clearly marked placeholder.
- **The Nurture pages are anonymised on purpose.** Don't add the product's name, a link to it, its screenshots, or wording taken from its website. Version 3 also hides the employer, and its "Project Meridian" name is fictional and scribbled out by design. Ask Shiza before changing what these pages reveal.
- **Match the house style.** Dates are short ("Aug ’24 – Sep ’25"), roles are abbreviated ("Sr. Product Designer"), and each project's meta row (Role, Timeline and so on) stays on one line. Animations start when a piece scrolls into view, except tickers.
- **Use her own email.** Wherever contact details appear, the address is shiza.akhtar@hotmail.com.

## Working together

Shiza and a collaborator both edit this repo, and pushing to `main` deploys the live site straight away.

1. **Pull before starting** (`git pull`), so the work starts from the latest version.
2. **Commit in small pieces as you go**, with clear messages, rather than in one large commit at the end.
3. **Before pushing, run `git pull --rebase`.** It replays the new commits on top of whatever the other person pushed. If two people changed the same lines, git stops at a conflict: show the person both versions, let them choose, and only then continue.
4. **Check the merged result in the preview, then push.** Never force-push to `main`.

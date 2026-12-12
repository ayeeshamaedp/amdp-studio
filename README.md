# AMDP — studio-style portfolio

A portfolio site for Ayeesha Mae Panotolan. Plain HTML, CSS and JavaScript — no build step.
Every push to `main` on GitHub is deployed by Vercel automatically.

## Where to edit

| What | File |
| --- | --- |
| Projects, reels, experience, email, phone, links | `js/data.js` |
| Hero line, statement, services & packages, project blurbs, about text, working hours, socials | `js/site.js` |
| Colours, fonts, spacing | `css/style.css` (the `:root` block at the top) |
| Behaviour (waving images, paper game, project panel) | `js/app.js` |
| Images | `assets/` |
| Pages | `index.html`, `about.html`, `services.html`, `works.html`, `project.html` (every `/works/<slug>`), `contact.html` |

- Words in `[[double brackets|#/work/slug]]` inside the statement become underlined links.
- After editing CSS or JS, bump the `?v=` number in `index.html` so browsers fetch the new file.

## Run it on your Mac

```bash
cd ~/projects/amdp-studio
python3 serve.py
# open http://localhost:8000
```

Font: Satoshi, from Fontshare (free for personal and commercial use).

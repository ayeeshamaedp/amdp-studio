# AMDP — studio-style portfolio

A one-page portfolio for Ayeesha Mae Panotolan. Plain HTML, CSS and JavaScript — no build step.
Every push to `main` on GitHub is deployed by Vercel automatically.

## Where to edit

| What | File |
| --- | --- |
| Projects, reels, experience, email, phone, links | `js/data.js` |
| Hero line, statement, services, works order, socials | `js/site.js` |
| Colours, fonts, spacing | `css/style.css` (the `:root` block at the top) |
| Behaviour (waving images, paper game, project panel) | `js/app.js` |
| Images | `assets/` |

- Words in `[[double brackets|#/work/slug]]` inside the statement become underlined links.
- After editing CSS or JS, bump the `?v=` number in `index.html` so browsers fetch the new file.

## Run it on your Mac

```bash
cd ~/projects/amdp-studio
python3 -m http.server 8000
# open http://localhost:8000
```

Font: Satoshi, from Fontshare (free for personal and commercial use).

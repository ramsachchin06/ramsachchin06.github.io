# Five Years, One Story

A one-page anniversary site: a sealed envelope opens into a scrolling story —
hero with a live day counter, a year-by-year timeline, a photo gallery with
lightbox, tap-to-reveal "reasons" cards, a handwritten letter that types itself
out, and a confetti finale.

Plain HTML, CSS and JavaScript. No build step, no dependencies, no npm.

---

## 1. Personalise it (10 minutes)

Open **`assets/js/data.js`**. That's the only file you need to touch. It holds:

| What | Where |
|---|---|
| Names, start date | `yourName`, `herName`, `startDate` |
| Hero text | `heroKicker`, `heroSubtitle` |
| The 5 chapters | `timeline` array |
| Gallery photos | `gallery` array |
| Reason cards | `reasons` array |
| The letter | `letter` (blank line = new paragraph) |
| Closing screen | `finaleTitle`, `finaleText` |

`startDate` drives the day/month/hour counters, so use your real date in
`YYYY-MM-DD` form.

## 2. Add your photos

Drop them in **`assets/photos/`** and make sure the filenames match `data.js`.
See `assets/photos/README.md` for the expected names and resizing tips.

Missing photos degrade gracefully into a soft placeholder, so you can build the
site first and add images as you find them.

## 3. Add a song (optional)

Put an `.mp3` in `assets/music/` and set `music: "assets/music/your-song.mp3"`
in `data.js`. It starts when she opens the envelope (browsers block autoplay
without a tap, which is exactly why the envelope exists). Leave `music: ""` to
hide the button.

## 4. Preview locally

Double-clicking `index.html` mostly works, but a tiny server is safer:

```
py -m http.server 5173
```

Then open <http://localhost:5173>.

## 5. Deploy to GitHub Pages

```
git init
git add .
git commit -m "Our anniversary site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Source: Deploy from a branch →
Branch: `main`, folder: `/ (root)` → Save.**

It goes live at `https://<your-username>.github.io/<repo>/` in about a minute.

> Make the repo **public** for free Pages hosting. If you'd rather she not
> stumble on it early, keep it private until the day, then flip it to public.
> Anyone with the link can view the site — there's no login on it.

### Want a nicer link?

Netlify and Cloudflare Pages both let you drag this folder in and give you a
custom subdomain for free, if `github.io` feels too techy for the occasion.

---

## Checklist for the day

- [ ] Real names and `startDate` in `data.js`
- [ ] 5 timeline chapters written in your own words
- [ ] Photos added and resized
- [ ] Letter rewritten (this is the part she'll reread)
- [ ] Opened it on **your phone** — that's how she'll see it
- [ ] Pages deployed and the link tested in a private window

# Abitha M — Personal Portfolio

A hand-built, animated portfolio site. No framework, no build step, no `node_modules`.
Open `index.html` in a browser and it runs.

```
index.html        page structure
css/style.css     all styling + light/dark themes + responsive rules
js/config.js      ← ALL YOUR CONTENT (projects, skills, links, email key)
js/scene.js       the animated 3D background (three.js, loaded from a CDN)
js/main.js        rendering + interactions
assets/           photo, résumé PDF, favicon
```

---

## 1. Changing your content

Open **`js/config.js`**. That one file holds everything: projects, skills,
timeline, awards, links and contact details. Save, refresh the browser, done.

**To swap a project**, find the `projects:` list and edit a `{ ... }` block:

```js
{
  title:   "Your new project",
  kicker:  "Small label above the title",
  summary: "One or two lines shown on the card.",
  tags:    ["Python", "PyTorch"],
  points:  ["Bullet shown in the pop-up.", "Another bullet."],
  metrics: [{ n: "94%", l: "accuracy" }],
  repo:    "https://github.com/abi672003/your-repo",
  demo:    "",          // leave empty to hide the button
  art:     "chart"      // "vrs" | "sql" | "chart"
}
```

Copy a block to add a project, delete a block to remove one.
Keep the commas between blocks.

---

## 2. Switching on the contact form  (required — 60 seconds)

The form is wired to **Web3Forms** (free, no server, no signup password).

1. Go to <https://web3forms.com>
2. Enter the email you want messages delivered to → **Create Access Key**
3. Open that inbox and copy the access key they send you
4. In `js/config.js`, replace `PASTE_YOUR_KEY_HERE`:

```js
web3formsKey: "a1b2c3d4-0000-0000-0000-abcdef123456",
```

Until a real key is in place, the form tells visitors to use your email
app instead — nothing silently disappears.

> Note: the form needs the site to be served over `http://` or `https://`.
> It will not send from a `file://` page opened by double-clicking.

---

## 3. Running it locally

```bash
cd "Portfolio personal"
python3 -m http.server 5173
# then open http://localhost:5173
```

---

## 4. Putting it online (free, permanent link)

### GitHub Pages — recommended

```bash
cd "Portfolio personal"
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/abi672003/portfolio.git   # create this repo first
git push -u origin main
```

Then on GitHub: **Settings → Pages → Source: Deploy from a branch →
`main` / `/ (root)` → Save**.

Your link, in about a minute:
`https://abi672003.github.io/portfolio/`

For a cleaner URL, name the repo `abi672003.github.io` instead — then the
site lives at `https://abi672003.github.io/`.

### Netlify — even faster

Go to <https://app.netlify.com/drop> and drag this whole folder onto the page.
You get a live link immediately, and can rename it to
`abitha-m.netlify.app` in site settings.

---

## 5. Adding it to LinkedIn

- **Profile → Contact info → Add website** → paste the link, label it "Portfolio"
- **Featured section → Add a link** → paste the link so it shows as a card
- Mention it in your About section

---

## 6. Before you share it

- [ ] Web3Forms key pasted into `js/config.js` and a test message received
- [ ] `links.linkedin` in `js/config.js` points at your real LinkedIn profile
- [ ] `repo` links on each project point at the real repositories
- [ ] `assets/Abitha-M-Resume.pdf` is the version you want people to download

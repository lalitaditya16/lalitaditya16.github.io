# Portfolio — Lalitaditya Charapanjeri

Multi page portfolio site. No build step, no dependencies. Plain HTML, CSS, and JS.

## Structure

```
index.html      Home: hero, stats, featured projects
projects.html   All projects with category filters
about.html      Experience, education, skills
contact.html    Contact links
css/style.css   Design system (dark theme, amber accent)
js/data.js      ALL content lives here. Edit this to update the site.
js/main.js      Rendering, filters, scroll animations, nav
```

## Updating content

Open `js/data.js`. Projects, experience, education, and skills are plain
JavaScript arrays. Add or edit entries and the pages update themselves.
No HTML edits needed.

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000

## Deploy

**GitHub Pages:** push this folder to a repo named `lalitaditya16.github.io`,
enable Pages in repo settings, done. Site lives at https://lalitaditya16.github.io

**Vercel:** `vercel` from this folder, or import the repo on vercel.com.
No framework preset needed, it is a static site.

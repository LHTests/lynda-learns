# Lynda Learns

Notes on AI, test automation and quality engineering. Built with [Astro](https://astro.build) and hosted on GitHub Pages.

Live site: https://lhtests.github.io/lynda-learns/

## Publish a new writeup

1. Create a new file in `src/content/writing/`, e.g. `my-new-post.md`. The file name becomes the URL.
2. Start it with this header (called front matter), then write in Markdown below it:

   ```markdown
   ---
   title: "Your post title"
   description: "One or two sentences shown on the cards and in search results."
   date: 2027-01-21
   category: "Event notes"   # or "Learning", "Investigation", etc.
   tags: ["AI", "Testing"]
   draft: false              # set true to keep it unpublished
   ---

   Your writing here. Use `##` for section headings.
   ```

3. Preview locally, then commit and push to `main`. GitHub Actions builds and publishes it in a minute or two.

## Run it locally

```bash
npm install      # first time only
npm run dev      # live preview at http://localhost:4321/lynda-learns/
npm run build    # production build into dist/
```

## One-time GitHub setup

In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Project layout

- `src/content/writing/`: the posts (Markdown)
- `src/pages/`: home, writing list, about, RSS
- `src/data/events.ts`: the "Coming up" events on the home page
- `src/data/now.ts`: the "Currently exploring" box on the home page
- `src/styles/global.css`: colours and design (see the variables at the top)
- `src/utils.ts`: site title and description
- `.github/workflows/deploy.yml`: automatic deployment

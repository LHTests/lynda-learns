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

3. Preview locally and use a branch/pull request. GitHub Actions runs the checks on pull requests; successful builds on `main` are published.

**Public repository warning:** `draft: true` excludes a post from the generated site, RSS and sitemap. It does not make the source Markdown private. Do not commit confidential drafts, credentials or sensitive client material to this repository.

## Run it locally

```bash
npm ci           # install the versions in the lockfile
npm run dev      # live preview at http://localhost:4321/lynda-learns/
npm run check    # Astro/TypeScript diagnostics
npm run build    # production build into dist/
npx playwright install chromium # first time running browser tests
npm test         # smoke tests against the production preview
```

## One-time GitHub setup

In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

- Enable Dependabot alerts and security updates in repository settings; the configuration also proposes routine npm and GitHub Actions updates.
- Consider requiring the build check before merging to `main`, if supported by your repository settings.
- The workflow automatically rebuilds weekly to remove expired events. An event may remain in the upcoming list until the next successful build.
- Moderate dependency advisories are reported but do not fail the build. Review them rather than forcing a downgrade; high and critical advisories fail the check.
- The site uses a meta Content Security Policy and referrer policy. GitHub Pages does not let this project set custom HTTP response headers (including anti-framing and MIME-sniffing protections); these remain hosting limitations. The policy permits HTTPS images and existing inline styles but blocks inline/third-party scripts, frames and form submissions. Update it deliberately if you introduce new integrations.

## Project layout

- `src/content/writing/`: the posts (Markdown)
- `src/pages/`: home, writing list, about, RSS
- `src/data/events.ts`: the "Coming up" events on the home page
- `src/data/now.ts`: the "Currently exploring" box on the home page
- `src/styles/global.css`: colours and design (see the variables at the top)
- `src/utils.ts`: site title and description
- `.github/workflows/deploy.yml`: automatic deployment

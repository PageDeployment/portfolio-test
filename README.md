# Alex Rivera — sample portfolio

A small, fictional designer/developer portfolio. **Alex Rivera is not a real person.**

This repo is a test fixture for **PageDeployment**: a public, standalone single-page app that
deploys on Vercel with zero configuration. Plain static files, no build step, no dependencies,
no trackers.

- `index.html`, `styles.css`, `app.js`: the whole site (images are inline SVG).
- `vercel.json`: sends every path to `/index.html`, so client-side routes survive a refresh.

## Routes to try

| Path | Page |
|---|---|
| `/` | Home |
| `/projects` | All projects |
| `/projects/tidepool` | Project detail |
| `/projects/fieldnotes` | Project detail |
| `/projects/lumen-type` | Project detail |
| `/about` | About |
| `/contact` | Contact form (a demo: nothing is sent) |
| `/anything-else` | The in-app "Page not found" page |

To test deep links, open `/projects/tidepool` directly and **refresh**: the page should load the
project, not a server 404. Back and forward should move between pages, and the tab title
changes per page.

## Run locally

Any static server that falls back to `index.html` for unknown paths works, for example
`npx serve -s .`

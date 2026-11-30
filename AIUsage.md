# AI Usage

| Date | Tool | What I asked for | What I kept or changed | How I checked it |
| --- | --- | --- | --- | --- |
| Nov 25–26 | Claude | Planning & restructuring: asked how to break down the Finals spec into steps and restructure our group's WattSpot idea to fit the `products` / `orders` / `order_items` schema | Kept the step order, and mapped Quezon City charging stations to products (area as category, rate as price, free plugs as stock) | Checked the final plan against every section of the spec before starting |
| Nov 27 | Claude | Supabase setup & SQL debugging: asked for a step-by-step guide to set up my project, and help structuring and debugging `db/schema.sql` (spec tables, Row Level Security, read-only policy and `grant select` for anon) and `db/seed.sql` | Kept the SQL structure; the station records come from our group's WattSpot project | Ran both scripts in my Supabase SQL Editor and verified all 10 rows appeared in the Table Editor |
| Nov 27 | Claude | Code: wrote my own version first, then had Claude draft `StationsModel.js`, `StationsViewModel.js`, `Router.js`, `Stations.js`, `index.html` and `styles.css` in the MVVM layout | Compared Claude's drafts against my original code so I could fix my bugs, revise the layout and finish the submitted files | Loaded every screen, tested search and the area filter, opened a valid and an invalid id, and verified the only `fetch` is inside the Model |
| Nov 27 | Claude | Module error debugging: a blank page caused by "Failed to resolve module specifier react/jsx-runtime" | Pinned `@babel/standalone@7` in my HTML based on the fix | Reloaded the page and confirmed the UI rendered with a clean Console (aside from Babel's expected warning) |
| Nov 27 | Claude | Database & 404 debugging: a "relation products does not exist" error and a missing favicon 404 | Fixed my execution order by running the schema before the seed, and added an empty favicon link | Re-ran both SQL files in order and reloaded the page with no 404 or relation errors |
| Nov 27 | Claude | Predict-then-run: asked Claude for help working through `availability()` before running it | Ran all four calls myself and pasted the browser's real output | Screenshot in `docs/predict-then-run.png` |

## What I did myself

- Coded the original WattSpot backend in our group project (GC2), which this storefront is based on: the API routes, pricing and validation in `server/`, and the Quezon City station data.
- Coded my own version of this storefront, then compared it with Claude's draft and used both to finish the submitted files.
- Created the GitHub repo and the Supabase project, ran the SQL, and set up `config.js` with my own keys.
- Ran and tested every screen, the search, the area filter, the error state and Retry, at desktop and phone width.
- Took all the screenshots in `docs/`.
- Wrote `reflection.md` in my own words.
- Recorded the 90-second video without AI.

## What I checked

- The publishable key is the only key in the app, `config.js` is ignored by git, and it is not on GitHub.
- The search for "mall" returned the same four stations in the Network tab and on the page.

## What I kept out of the chat

I never pasted my Supabase secret key, any `.env` values or anyone's personal data. I did share my project URL and publishable key, which are meant to be public in the browser and are protected by Row Level Security.

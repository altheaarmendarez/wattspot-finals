# AI Usage

Tool: Claude (claude.ai), November 2026.

## What I used it for

- Supabase setup: writing `db/schema.sql` (the spec's tables plus Row Level Security, a read-only policy and `grant select` for the anon role) and `db/seed.sql` (10 stations).
- Code: I coded my own version first, but it was incomplete, so Claude also drafted `StationsModel.js`, `StationsViewModel.js`, `Router.js`, `Stations.js`, `index.html` and `styles.css` in the MVVM layout the spec asks for. I compared them with mine so I could revise them and add what was needed to finish the submitted files.
- Debugging: fixing a blank page caused by Babel 8 (the error was "Failed to resolve module specifier react/jsx-runtime"; the fix was pinning `@babel/standalone@7`), fixing the favicon 404, and fixing a "relation products does not exist" error (I had run the seed before the schema).
- Predict-then-run: Claude helped me trace `availability()`. I ran all four calls myself in the Console, and the real output in the file is what my browser printed.

## What I did myself

- Coded the original WattSpot backend in our group project (GC2), which this storefront is based on: the API routes, pricing and validation in `server/`, and the Quezon City station data.
- Coded my own version of this storefront, then compared it with Claude's draft and used both to finish the submitted files.
- Created the GitHub repo and the Supabase project, ran the SQL, and set up `config.js` with my own keys.
- Ran and tested every screen, the search, the area filter, the error state and Retry, at desktop and phone width.
- Took all the screenshots in `docs/`.
- Wrote `reflection.md` in my own words.
- Recorded the 90-second video without AI.

## What I checked

- Every claim in the README matches the code (for example, the only `fetch` is in the Model).
- The publishable key is the only key in the app, `config.js` is ignored by git, and it is not on GitHub.
- The search for "mall" returned the same four stations in the Network tab and on the page.

## What I kept out of the chat

I never pasted my Supabase secret key, any `.env` values or anyone's personal data. I did share my project URL and publishable key, which are meant to be public in the browser and are protected by Row Level Security.

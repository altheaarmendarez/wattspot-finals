# WattSpot Storefront

WattSpot is a directory of EV charging stations in Quezon City. This is my individual Finals storefront for ITMGT 45.03. It reads live station data from my own Supabase project and shows it on three screens, built with React loaded from a CDN (no build step).

The database has three tables: `products`, `orders` and `order_items`. Each station is a row in `products`: `name` is the station, `category` is the area, `price` is the rate in ₱ per kWh, and `stock` is the number of free plugs. `orders` and `order_items` stay empty for now and have no read policy.

## Screens

- Home (`#/`): a short intro, a Browse button, and three featured stations (the ones with the most free plugs).
- Stations (`#/stations`): every station, with search by name and a filter by area.
- Station detail (`#/stations/:id`): the area, rate, free plugs and station code, plus a Get directions link. A sold-out station shows "Find another station" instead.

## How to run it

1. Create a free Supabase project.
2. In the SQL Editor, run `db/schema.sql` first, then `db/seed.sql`. This makes the tables, turns on Row Level Security, lets the public (anon) role read `products` only, and adds 10 stations.
3. Copy `config.example.js` to `config.js` and fill in your Project URL and publishable key (Project Settings → API). `config.js` is in `.gitignore`, so it is never committed.
4. In this folder, run `python3 -m http.server 3000` and open `http://localhost:3000`. It has to be served over HTTP, because ES modules do not load from `file://`.

Only the publishable key is used in the browser. The secret key is never in this repo or the app.

## How the code is organised (MVVM)

- Model, `StationsModel.js`: the only file that calls `fetch`. It builds the Supabase REST URLs (search with `ilike`, area filter with `eq`, featured with `stock=gt.0`) and throws an error if the response is not OK.
- ViewModel, `StationsViewModel.js`: React hooks that hold state and call the Model. There is no `fetch` or DOM code here. `useLoad` turns every request into one of four states, and ignores a response that arrives after a newer request.
- View, `Stations.js`: JSX only. It shows what the ViewModel gives it.
- `Router.js` is a small hash router, and `index.html` loads React 18, ReactDOM 18 and Babel 7.

## The four states

Every screen that loads data handles all four:

- Loading: "Loading stations…"
- Empty: "No stations found for …" with a Show all stations button
- Error: the error message with a Retry button that runs the request again
- Ready: the station cards

## Computed field

`availability(stock)` turns the free-plug count into a label and a level for the badge: 0 gives "Full right now" (red), 1 gives "Only 1 plug free" (amber), and anything else gives "N plugs free" (green). It is worked out in the ViewModel, not stored.

## Evidence in `docs/`

- `console-error.png`: the error state and the 401 in the Console, from a deliberately broken key
- `network-list.png` and `network-list-headers.png`: the request for a "mall" search, its 200 OK and the four rows returned
- `predict-then-run.md` and `predict-then-run.png`: predictions for `availability()` compared with the real output

## Known limits

- Babel runs in the browser, so the Console shows its expected warning.
- Free plugs are seed data, not live charger status.
- A free Supabase project pauses after a week without use. If the page shows the error state, open the Supabase dashboard to wake it, then press Retry.

## AI use

See `AIUsage.md`.

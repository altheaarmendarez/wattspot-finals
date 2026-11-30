# Reflection

## 1. RLS vs hiding the key

Client-side security cannot rely on hiding keys, because `config.js` is downloaded by the browser and visible in DevTools. Instead, Row Level Security (RLS) enforces permissions directly at the database level: because the policy restricts the `anon` role to `SELECT` on `products`, a leaked key still cannot modify data or read orders.

## 2. Why the computed field is in the ViewModel

`availability(stock)` is calculated from `stock`, so a separate column would store the same fact twice and could disagree with `stock` whenever it changes. Deriving the display labels and color levels (like "Only 1 plug free" and `low`) in the ViewModel also keeps presentation logic out of the View and the database. Testing showed how strict types matter here: passing `"0"` as text accidentally fell through to `"ok"`.

## 3. Why 200 with an empty array is correct

When a search like "zzz" matches nothing, the request still succeeded, so the API rightly returns a `200` with an empty array (`[]`) rather than a `404` or `500`. This allows the View to show the empty state ("No stations found for…") instead of a broken-app Retry prompt.

## 4. The hardest state

The Error state was the hardest to build, because I had to deliberately break the API key to trigger a `401` and wire up an attempt counter so Retry actually re-ran the request. It taught me that failure states must be intentionally provoked during testing.

## 5. The file for each layer

- Model, `StationsModel.js`: the only file that calls `fetch` to talk to Supabase.
- ViewModel, `StationsViewModel.js`: manages the hooks, the four UI states and the computed `availability(stock)` function.
- View, `Stations.js`: renders the JSX screens from what the ViewModel gives it.
- `Router.js`: switches between the three screens using the URL hash.

## 6. Worse than GC2

This build is worse than GC2 because the app is entirely read-only. GC2 validated bookings on the server and rejected double bookings with a `409`, but users here cannot reserve anything, and "free plugs" is just a static seed value rather than live slot availability.

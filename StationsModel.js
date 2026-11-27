// MODEL: the only file that talks to Supabase.
// It builds the request URLs, calls fetch, and returns plain rows.
// No React state, no DOM, no business rules here.
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

const COLUMNS = "id,sku,name,category,price,stock";

// Every request goes through here: one place for the key and the error check.
async function getRows(path) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
  });
  if (!res.ok) throw new Error(`Could not load stations (${res.status})`);
  return res.json(); // always an array, even when nothing matched
}

// List screen. q = search text (matches the name), area = category filter.
// PostgREST uses * as the wildcard, like % in SQL.
export function listStations(q, area) {
  let path = `products?select=${COLUMNS}&order=name`;
  if (q) path += `&name=ilike.*${encodeURIComponent(q)}*`;
  if (area) path += `&category=eq.${encodeURIComponent(area)}`;
  return getRows(path);
}

// Every area, for the filter dropdown.
export function listAreas() {
  return getRows("products?select=category&order=category");
}

// Home screen: three stations with free plugs, most free first.
export function listFeatured() {
  return getRows(`products?select=${COLUMNS}&stock=gt.0&order=stock.desc&limit=3`);
}

// Detail screen: one row by its id. An unknown id comes back as [].
export function getStation(id) {
  return getRows(`products?select=*&id=eq.${encodeURIComponent(id)}`);
}

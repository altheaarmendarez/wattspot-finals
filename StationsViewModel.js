// VIEWMODEL: state, derived values and actions, used by the View as hooks.
// It calls the Model for data. It never calls fetch and never touches the DOM.
import { listStations, listAreas, listFeatured, getStation } from "./StationsModel.js";

const { useState, useEffect } = React;

// THE ONE COMPUTED FIELD: how easy it is to get a plug right now.
// It is worked out from stock (free plugs); it is not a column in the table.
export function availability(stock) {
  if (stock === 0) return { label: "Full right now", level: "full" };
  if (stock === 1) return { label: "Only 1 plug free", level: "low" };
  return { label: `${stock} plugs free`, level: "ok" };
}

function withAvailability(row) {
  return { ...row, availability: availability(row.stock) };
}

// Shared loader: turns one Model call into the four states.
// status is "loading", "empty", "error" or "ready".
function useLoad(load, inputs) {
  const [result, setResult] = useState({ status: "loading", rows: [], error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true; // ignore answers from an older request
    setResult({ status: "loading", rows: [], error: "" });
    load()
      .then((rows) => {
        if (!current) return;
        const shaped = rows.map(withAvailability);
        setResult({ status: shaped.length === 0 ? "empty" : "ready", rows: shaped, error: "" });
      })
      .catch((err) => {
        if (current) setResult({ status: "error", rows: [], error: err.message });
      });
    return () => { current = false; };
  }, [...inputs, attempt]);

  // retry re-runs the same call
  return { ...result, retry: () => setAttempt((n) => n + 1) };
}

// Home screen
export function useFeatured() {
  return useLoad(() => listFeatured(), []);
}

// List screen: search text, area filter, and the rows they return
export function useStations() {
  const [typed, setTyped] = useState("");   // what is in the search box
  const [query, setQuery] = useState("");   // what was last searched
  const [area, setArea] = useState("");     // "" = every area
  const [areas, setAreas] = useState([]);

  const result = useLoad(() => listStations(query, area), [query, area]);

  useEffect(() => {
    listAreas()
      .then((rows) => setAreas([...new Set(rows.map((r) => r.category))]))
      .catch(() => setAreas([])); // the list still works without the dropdown
  }, []);

  // words describing the current search, for the empty state
  const searchedFor = [query && `"${query}"`, area && `in ${area}`].filter(Boolean).join(" ");

  return {
    ...result,
    typed, query, area, areas, searchedFor,
    setTyped,
    search: () => setQuery(typed.trim()),
    chooseArea: (value) => setArea(value),
    clear: () => { setTyped(""); setQuery(""); setArea(""); },
  };
}

// Detail screen: one station by id. No row = "not found".
export function useStation(id) {
  const validId = /^\d+$/.test(id); // ids are whole numbers
  const result = useLoad(
    () => (validId ? getStation(id) : Promise.resolve([])),
    [id]
  );
  return { ...result, station: result.rows[0] || null };
}

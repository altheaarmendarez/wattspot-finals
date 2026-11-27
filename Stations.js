// VIEW: draws whatever state the ViewModel hands it.
// No fetch, no Supabase URL, no business rules here.

import { useFeatured, useStations, useStation } from "./StationsViewModel.js";
import { useRoute } from "./Router.js";

function peso(price) {
  return Number(price) === 0 ? "Free charging" : `₱${Number(price).toFixed(2)} / kWh`;
}

// Loading, error and empty look the same on every screen
function Loading({ what }) {
  return <p className="state">Loading {what}…</p>;
}

function ErrorBox({ message, onRetry }) {
  return (
    <div className="state error" role="alert">
      <p>Something went wrong: {message}</p>
      <button className="btn" onClick={onRetry}>Retry</button>
    </div>
  );
}

function Badge({ availability }) {
  return <span className={`badge ${availability.level}`}>{availability.label}</span>;
}

function StationCard({ s }) {
  return (
    <a className="card" href={`#/stations/${s.id}`}>
      <div className="card-top">
        <h3>{s.name}</h3>
        <Badge availability={s.availability} />
      </div>
      <p className="muted">{s.category} · {peso(s.price)}</p>
    </a>
  );
}

// Screen 1: Home
function Home() {
  const vm = useFeatured();
  return (
    <main>
      <section className="hero">
        <h1>Every Quezon City charger, one search.</h1>
        <p>See which EV chargers have free plugs right now, across every network.</p>
        <a className="btn primary" href="#/stations">Browse stations</a>
      </section>
      <h2>Free plugs right now</h2>
      {vm.status === "loading" && <Loading what="stations" />}
      {vm.status === "error" && <ErrorBox message={vm.error} onRetry={vm.retry} />}
      {vm.status === "empty" && <p className="state">No station has a free plug right now.</p>}
      {vm.status === "ready" && (
        <div className="grid">{vm.rows.map((s) => <StationCard key={s.id} s={s} />)}</div>
      )}
    </main>
  );
}

// Screen 2: List
function StationList() {
  const vm = useStations();
  return (
    <main>
      <h1>All stations</h1>
      <form className="filters" onSubmit={(e) => { e.preventDefault(); vm.search(); }}>
        <input
          type="search"
          placeholder="Search a mall or station…"
          value={vm.typed}
          onChange={(e) => vm.setTyped(e.target.value)}
          aria-label="Search stations"
        />
        <select value={vm.area} onChange={(e) => vm.chooseArea(e.target.value)} aria-label="Area">
          <option value="">All areas</option>
          {vm.areas.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <button className="btn primary" type="submit">Search</button>
      </form>

      {vm.status === "loading" && <Loading what="stations" />}
      {vm.status === "error" && <ErrorBox message={vm.error} onRetry={vm.retry} />}
      {vm.status === "empty" && (
        <div className="state">
          <p>No stations found for {vm.searchedFor}.</p>
          <button className="btn" onClick={vm.clear}>Show all stations</button>
        </div>
      )}
      {vm.status === "ready" && (
        <>
          <p className="muted">{vm.rows.length} station(s)</p>
          <div className="grid">{vm.rows.map((s) => <StationCard key={s.id} s={s} />)}</div>
        </>
      )}
    </main>
  );
}

// Screen 3: Detail
function StationDetail({ id }) {
  const vm = useStation(id);
  return (
    <main>
      <a className="back" href="#/stations">← All stations</a>
      {vm.status === "loading" && <Loading what="this station" />}
      {vm.status === "error" && <ErrorBox message={vm.error} onRetry={vm.retry} />}
      {vm.status === "empty" && (
        <div className="state">
          <h1>Station not found</h1>
          <p>There is no station with id "{id}". It may have been removed, or the link is wrong.</p>
          <a className="btn primary" href="#/stations">Browse all stations</a>
        </div>
      )}
      {vm.status === "ready" && (
        <article className="detail">
          <h1>{vm.station.name}</h1>
          <Badge availability={vm.station.availability} />
          <dl>
            <dt>Area</dt><dd>{vm.station.category}</dd>
            <dt>Rate</dt><dd>{peso(vm.station.price)}</dd>
            <dt>Free plugs now</dt><dd>{vm.station.stock}</dd>
            <dt>Station code</dt><dd>{vm.station.sku}</dd>
          </dl>
          {vm.station.stock === 0 ? (
            <div className="state">
              <p>All plugs here are in use right now.</p>
              <a className="btn primary" href="#/stations">Find another station</a>
            </div>
          ) : (
            <a
              className="btn primary"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(vm.station.name + " Quezon City")}`}
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          )}
        </article>
      )}
    </main>
  );
}

function App() {
  const route = useRoute();
  return (
    <>
      <header className="topbar">
        <a className="logo" href="#/">WattSpot</a>
        <nav><a href="#/">Home</a><a href="#/stations">Stations</a></nav>
      </header>
      {route.screen === "home" && <Home />}
      {route.screen === "list" && <StationList />}
      {route.screen === "detail" && <StationDetail id={route.id} />}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

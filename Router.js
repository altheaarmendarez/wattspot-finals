// Tiny hash router: #/ = Home, #/stations = List, #/stations/5 = Detail.
// Not one of the three layers; it only reads the address bar.
const { useState, useEffect } = React;

function readHash() {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/");
  if (parts[0] === "stations" && parts[1]) return { screen: "detail", id: parts[1] };
  if (parts[0] === "stations") return { screen: "list" };
  return { screen: "home" };
}

export function useRoute() {
  const [route, setRoute] = useState(readHash());
  useEffect(() => {
    const onChange = () => { setRoute(readHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

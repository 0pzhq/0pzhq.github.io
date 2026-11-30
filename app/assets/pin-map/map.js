// Only the user's open map requests visible OpenStreetMap tiles. The service
// worker ignores external URLs and the browser honors the tile cache headers.
export function createPinMap({ leaflet: L, host, center, initialHash, select, bounds, tileError, tileReady, zoomIn, zoomOut }) {
  const map = L.map(host, {
    center: center ? [center.lat, center.lon] : [22, 8], zoom: center ? 12 : 2, minZoom: 1, maxZoom: 19,
    zoomControl: false, attributionControl: true, doubleClickZoom: false, zoomAnimation: false,
    worldCopyJump: true
  });
  function fitArea(hash) {
    const { south, west, north, east } = bounds(hash);
    map.fitBounds([[south, west], [north, east]], { padding: [22, 28], maxZoom: 16, animate: false });
  }
  if (initialHash) fitArea(initialHash);
  map.attributionControl.setPrefix(false);
  L.control.zoom({ zoomInTitle: zoomIn, zoomOutTitle: zoomOut }).addTo(map);
  const layer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, keepBuffer: 0, updateWhenIdle: true,
    attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  });
  let showingError = false;
  layer.on("tileerror", () => { if (!showingError) { showingError = true; tileError(); } });
  layer.on("tileload", () => { if (showingError) { showingError = false; tileReady(); } });
  layer.addTo(map);
  const marker = L.marker([0, 0], {
    interactive: false, keyboard: false,
    icon: L.divIcon({
      className: "oz-pin-marker", iconSize: [24, 32], iconAnchor: [12, 31],
      html: '<svg width="24" height="32" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 31C9 25 1 17 1 12a11 11 0 0 1 22 0c0 5-8 13-11 19Z" fill="#ffcb45" stroke="#49300b" stroke-width="1.7"/><circle cx="12" cy="12" r="3.6" fill="#49300b"/></svg>'
    })
  });
  let footprint;
  function choose(location) {
    const point = map.wrapLatLng(location);
    if (Math.abs(point.lat) <= 85.05113) select({ lat: point.lat, lon: point.lng });
  }
  map.on("click", event => choose(event.latlng));
  const chooseCenter = () => choose(map.getCenter());
  const keydown = event => {
    if (event.target === host && event.key === "Enter") { event.preventDefault(); chooseCenter(); }
  };
  host.addEventListener("keydown", keydown);
  const resize = new ResizeObserver(() => map.invalidateSize({ pan: false }));
  resize.observe(host);
  return {
    chooseCenter,
    centerView(point, zoom = map.getZoom()) { map.setView([point.lat, point.lon], zoom, { animate: false }); },
    fitArea,
    draw(point, hash) {
      footprint?.remove(); footprint = undefined;
      if (!point || !hash) { marker.remove(); return; }
      const { south, west, north, east } = bounds(hash);
      footprint = L.rectangle([[south, west], [north, east]], {
        color: "#985900", weight: 2, dashArray: "5 4", fillColor: "#ffc346", fillOpacity: 0.14, interactive: false
      }).addTo(map);
      marker.setLatLng([point.lat, point.lon]).addTo(map);
    },
    dispose() { resize.disconnect(); host.removeEventListener("keydown", keydown); map.remove(); }
  };
}

/* OZ resource 060 */

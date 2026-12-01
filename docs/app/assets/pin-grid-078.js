// Four adjacent maximum-range discovery cells around a geographic anchor.
// They are local discovery areas, not administrative districts or national boundaries.
export const DISCOVERY_GRID_PRECISION = 3;
const wrapLongitude = lon => ((lon + 180) % 360 + 360) % 360 - 180;
export function districtGrid({lat, lon}, {encode, bounds}) {
  if (!Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lon) || Math.abs(lon) > 180)
    throw Error('A valid geographic anchor is required.');
  lon = wrapLongitude(lon);
  const box = bounds(encode(Math.max(-90 + 1e-9, Math.min(90 - 1e-9, lat)), lon, DISCOVERY_GRID_PRECISION));
  const height = box.north - box.south, width = box.east - box.west;
  // Choose the nearest shared corner so HOME is inside the square. Clamp at
  // the poles and wrap at the antimeridian without duplicating a cell.
  const horizontal = Math.max(-90 + height, Math.min(90 - height,
    lat < (box.south + box.north) / 2 ? box.south : box.north));
  const vertical = lon < (box.west + box.east) / 2 ? box.west : box.east;
  return Object.freeze([
    ['NW', horizontal + height / 2, vertical - width / 2],
    ['NE', horizontal + height / 2, vertical + width / 2],
    ['SW', horizontal - height / 2, vertical - width / 2],
    ['SE', horizontal - height / 2, vertical + width / 2]
  ].map(([quadrant, north, east], index) => {
    const geohash = encode(north, wrapLongitude(east), DISCOVERY_GRID_PRECISION), cell = bounds(geohash);
    return Object.freeze({index:index + 1, quadrant, geohash,
      lat:(cell.south + cell.north) / 2, lon:(cell.west + cell.east) / 2});
  }));
}

/* OZ resource 078 */

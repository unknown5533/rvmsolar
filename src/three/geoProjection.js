// Bounds and projection are derived from the Government of India state feature
// stored at public/data/maharashtra.geojson (4326).
const bounds = { west: 72.64199057033973, east: 80.8976843176878, south: 15.60608518461452, north: 22.030269372833256 }
export const projectionCenter = [(bounds.west + bounds.east) / 2, (bounds.south + bounds.north) / 2]
export const longitudeScale = Math.cos((projectionCenter[1] * Math.PI) / 180)
export const projectedBounds = bounds
export const mapFit = 4.35 / Math.max((bounds.east - bounds.west) * longitudeScale, bounds.north - bounds.south)
export function geoToMapPosition(longitude, latitude) {
  return [(longitude - projectionCenter[0]) * longitudeScale, latitude - projectionCenter[1]]
}

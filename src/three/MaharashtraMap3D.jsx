import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import { easing } from 'maath'
import { projectLocations } from '../data/projects.js'
import EnergyParticles from './EnergyParticles.jsx'
import { geoToMapPosition, mapFit } from './geoProjection.js'

function simplifyRing(points, tolerance = 0.0016) {
  if (points.length < 5) return points
  const sqTolerance = tolerance * tolerance
  const sqDistanceToSegment = (point, start, end) => {
    let x = start[0], y = start[1]
    let dx = end[0] - x, dy = end[1] - y
    if (dx !== 0 || dy !== 0) {
      const t = ((point[0] - x) * dx + (point[1] - y) * dy) / (dx * dx + dy * dy)
      if (t > 1) { x = end[0]; y = end[1] }
      else if (t > 0) { x += dx * t; y += dy * t }
    }
    dx = point[0] - x; dy = point[1] - y
    return dx * dx + dy * dy
  }
  const simplifyOpen = (ring) => {
    const markers = new Uint8Array(ring.length)
    const first = 0, last = ring.length - 1
    const stack = [[first, last]]
    markers[first] = markers[last] = 1
    while (stack.length) {
      const [start, end] = stack.pop()
      let maxDistance = sqTolerance, index = -1
      for (let i = start + 1; i < end; i++) {
        const distance = sqDistanceToSegment(ring[i], ring[start], ring[end])
        if (distance > maxDistance) { maxDistance = distance; index = i }
      }
      if (index !== -1) {
        markers[index] = 1
        stack.push([start, index], [index, end])
      }
    }
    return ring.filter((_, index) => markers[index])
  }
  const openRing = points.slice(0, -1)
  let pivot = 0
  for (let i = 1; i < openRing.length; i++) {
    if (openRing[i][0] < openRing[pivot][0]) pivot = i
  }
  const rotated = [...openRing.slice(pivot), ...openRing.slice(0, pivot)]
  const simplified = simplifyOpen([...rotated, rotated[0]])
  return simplified.length >= 4 ? simplified : points
}

const projectedLocations = projectLocations.map((location) => ({ ...location, position: geoToMapPosition(...location.coordinates) }))

function makeShapes(projectedPolygons) {
  return projectedPolygons.map((polygon) => {
    const [outer, ...holes] = polygon
    const shape = new THREE.Shape()
    outer.forEach(([x, y], index) => index === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y))
    shape.closePath()
    holes.forEach((ring) => {
      const hole = new THREE.Path()
      ring.forEach(([x, y], index) => index === 0 ? hole.moveTo(x, y) : hole.lineTo(x, y))
      hole.closePath()
      shape.holes.push(hole)
    })
    return shape
  })
}

function StateGeometry({ selectedLocation, projectedPolygons }) {
  const group = useRef(null)
  const routeLines = useRef([])
  const shapes = useMemo(() => makeShapes(projectedPolygons), [projectedPolygons])
  const outlines = useMemo(() => projectedPolygons.map((polygon) => polygon[0].map(([x, y]) => [x, y, 0.16])), [projectedPolygons])
  const selectedOffset = selectedLocation ? geoToMapPosition(...selectedLocation.coordinates) : [0, 0]
  const routes = [[0, 1], [1, 2]].map(([from, to]) => {
    const [x1, y1] = projectedLocations[from].position
    const [x2, y2] = projectedLocations[to].position
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(x1, y1, 0.16),
      new THREE.Vector3((x1 + x2) / 2, (y1 + y2) / 2 + 0.13, 0.22),
      new THREE.Vector3(x2, y2, 0.16),
    )
    return curve.getPoints(30)
  })

  useFrame((state, delta) => {
    if (group.current) {
      const focusedFit = mapFit * (selectedLocation ? 1.08 : 1)
      easing.damp3(group.current.position, [-selectedOffset[0] * focusedFit, -selectedOffset[1] * focusedFit, 0], 0.8, delta)
      easing.damp3(group.current.scale, [focusedFit, focusedFit, focusedFit], 0.8, delta)
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      routeLines.current.forEach((line) => { if (line?.material) line.material.dashOffset = -state.clock.elapsedTime * 0.12 })
    }
  })

  return <group ref={group} scale={mapFit} rotation={[0.12, 0, 0]}>
    <mesh castShadow receiveShadow>
      <extrudeGeometry args={[shapes, { depth: 0.085, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.012, bevelThickness: 0.02, curveSegments: 1 }]} />
      <meshStandardMaterial color="#315d3b" emissive="#173d25" emissiveIntensity={0.34} metalness={0.16} roughness={0.62} />
    </mesh>
    {outlines.map((points, index) => <group key={`edge-${index}`}>
      <Line points={points.map(([x, y, z]) => [x, y, z - 0.02])} color="#90f342" transparent opacity={0.3} lineWidth={4} />
      <Line points={points} color="#c8ff63" transparent opacity={0.98} lineWidth={2} />
    </group>)}
    {routes.map((points, index) => <Line key={`route-${index}`} ref={(node) => { routeLines.current[index] = node }} points={points} color="#e6f7a3" transparent opacity={0.56} lineWidth={1.6} dashed dashSize={0.09} gapSize={0.045} />)}
    {projectedLocations.map((location) => <mesh key={location.id} position={[location.position[0], location.position[1], 0.155]}>
      <sphereGeometry args={[0.025, 14, 14]} /><meshBasicMaterial color="#efffc4" />
    </mesh>)}
    <EnergyParticles count={48} area={[5.6, 5.1, 0.7]} />
  </group>
}

function MapFallback({ projectedPolygons = [], loading = false }) {
  if (loading) return <div className="map-loading" role="status"><span className="loading-orbit"/><span>Loading Maharashtra</span></div>
  if (!projectedPolygons.length) return <div className="map-loading map-unavailable" role="status"><span>Regional map unavailable</span></div>
  const outerRings = projectedPolygons.map((polygon) => polygon[0])
  const points = outerRings.flat()
  const xs = points.map(([x]) => x), ys = points.map(([, y]) => y)
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys)
  const path = outerRings.map((ring) => `${ring.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${-y}`).join(' ')} Z`).join(' ')
  return <svg className="map-fallback" viewBox={`${minX} ${-maxY} ${maxX - minX} ${maxY - minY}`} role="img" aria-label="Map of Maharashtra">
    <path d={path} fill="#315d3b" fillRule="evenodd" stroke="#c8ff63" strokeWidth="0.035" vectorEffect="non-scaling-stroke" />
  </svg>
}

export default function MaharashtraMap3D({ selectedLocation }) {
  const [boundary, setBoundary] = useState(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let active = true
    fetch(`${import.meta.env.BASE_URL}data/maharashtra.geojson`)
      .then((response) => { if (!response.ok) throw new Error('Boundary request failed'); return response.json() })
      .then((data) => { if (active) setBoundary(data) })
      .catch(() => { if (active) setFailed(true) })
    return () => { active = false }
  }, [])
  const feature = boundary?.features?.find((entry) => entry.properties?.STNAME === 'Maharashtra' && String(entry.properties?.STCODE11) === '27')
  const geometry = feature?.geometry
  const polygons = useMemo(() => geometry?.type === 'Polygon' ? [geometry.coordinates] : geometry?.type === 'MultiPolygon' ? geometry.coordinates : [], [geometry])
  const projectedPolygons = useMemo(() => polygons.map((polygon) => polygon.map((ring) => simplifyRing(ring).map(([longitude, latitude]) => geoToMapPosition(longitude, latitude)))), [polygons])
  if (!feature || !polygons.length) return <MapFallback loading={!failed} />
  return <div className="maharashtra-canvas" role="img" aria-label="Three dimensional map of Maharashtra">
    <Canvas fallback={<MapFallback projectedPolygons={projectedPolygons} />} camera={{ position: [0, 0, 7.5], fov: 38 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} shadows>
      <ambientLight intensity={0.58} />
      <directionalLight position={[-3, 5, 7]} intensity={2.2} color="#f2ffe4" castShadow />
      <pointLight position={[1.4, -1.3, 2]} intensity={8} color="#92e847" />
      <StateGeometry selectedLocation={selectedLocation} projectedPolygons={projectedPolygons} />
    </Canvas>
  </div>
}

import { useState } from 'react'

export default function EnergyMarkers() {
  const [selected, setSelected] = useState('')
  const markers = [{ id: 'wind', icon: '✳', label: 'Wind energy' }, { id: 'solar', icon: '☼', label: 'Solar energy' }, { id: 'grid', icon: '⌁', label: 'Renewable energy' }]
  return <div className="marker-list" aria-label="Renewable energy network">{markers.map(marker => <button type="button" key={marker.id} className={`energy-marker marker-${marker.id}${selected === marker.id ? ' is-selected' : ''}`} aria-label={marker.label} aria-pressed={selected === marker.id} onClick={() => setSelected(selected === marker.id ? '' : marker.id)}><i aria-hidden="true">{marker.icon}</i><small>{marker.label}</small></button>)}{selected && <span className="marker-status" role="status">{markers.find(marker => marker.id === selected)?.label}</span>}</div>
}

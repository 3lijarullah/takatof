import { useMemo, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Circle, useMap, AttributionControl } from 'react-leaflet'
import L from 'leaflet'
import { useEffect } from 'react'
import { MAP_VIEW } from '../../data/lands'
import { num } from '../../lib/format'

const pinHtml = (label, active) => {
  const bg = active ? '#0E6B5C' : '#FFFFFF'
  const fg = active ? '#FFFFFF' : '#15221F'
  const dot = active ? '#0E6B5C' : '#0E6B5C'
  return `
  <div>
    <div style="background:${bg};color:${fg};border:1.5px solid ${active ? '#0E6B5C' : '#E5EAE8'};border-radius:999px;padding:7px 13px;font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:600;font-size:12px;line-height:1;white-space:nowrap;box-shadow:0 8px 20px -8px rgba(21,34,31,0.45);">${label}</div>
    <div style="width:2px;height:9px;background:${dot};opacity:.85;"></div>
    <div style="width:11px;height:11px;border-radius:999px;background:${dot};border:2.5px solid #fff;box-shadow:0 2px 6px rgba(21,34,31,.3);"></div>
  </div>`
}

/** لا نقرّب إلا بعد اختيار المستخدم — عند الفتح تبقى كل المواقع ظاهرة. */
function Recenter({ coords }) {
  const map = useMap()
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!coords) return
    map.flyTo(coords, Math.max(map.getZoom(), 13), { duration: 0.9 })
  }, [coords, map])
  return null
}

function Resizer() {
  const map = useMap()
  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize(), 180)
    const onResize = () => map.invalidateSize()
    window.addEventListener('resize', onResize)
    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', onResize)
    }
  }, [map])
  return null
}

export default function LandMap({ lands, selectedId, onSelect, className }) {
  const icons = useMemo(
    () =>
      Object.fromEntries(
        lands.map((l) => {
          const active = l.id === selectedId
          return [
            l.id,
            L.divIcon({
              className: 'tk-pin',
              html: pinHtml(`${num(l.pricePerMeter)} ر.س/م²`, active),
              iconSize: [0, 0],
              iconAnchor: [0, 0],
            }),
          ]
        }),
      ),
    [lands, selectedId],
  )

  const selected = lands.find((l) => l.id === selectedId)

  return (
    <div className={className}>
      <MapContainer
        center={MAP_VIEW.center}
        zoom={MAP_VIEW.zoom}
        scrollWheelZoom={false}
        zoomControl={false}
        className="h-full w-full"
        attributionControl={false}
      >
        <AttributionControl position="bottomleft" prefix={false} />
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap &copy; CARTO'
          subdomains={['a', 'b', 'c', 'd']}
          maxZoom={19}
        />
        <Resizer />
        <Recenter coords={selected?.coords} />

        {lands.map((l) => (
          <Circle
            key={`c-${l.id}`}
            center={l.coords}
            radius={l.id === selectedId ? 620 : 420}
            pathOptions={{
              color: '#0E6B5C',
              weight: l.id === selectedId ? 2 : 1,
              opacity: l.id === selectedId ? 0.6 : 0.25,
              fillColor: '#0E6B5C',
              fillOpacity: l.id === selectedId ? 0.14 : 0.06,
            }}
          />
        ))}

        {lands.map((l) => (
          <Marker
            key={l.id}
            position={l.coords}
            icon={icons[l.id]}
            zIndexOffset={l.id === selectedId ? 1000 : 0}
            eventHandlers={{ click: () => onSelect(l.id) }}
            keyboard={false}
          />
        ))}
      </MapContainer>
    </div>
  )
}

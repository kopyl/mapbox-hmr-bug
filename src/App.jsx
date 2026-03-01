import React, { useRef, useState, useLayoutEffect } from 'react'
import mapboxgl from 'mapbox-gl'
import ChildComponent from './ChildComponent'

mapboxgl.accessToken = 'YOUR_KEY'

export default function App() {
  const map = useRef(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  useLayoutEffect(() => {
    map.current = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-74.5, 40],
      zoom: 9,
    })

    map.current.on('load', () => {
      map.current.addSource('my-source', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      })
      setMapLoaded(true)
    })

    map.current.on('remove', () => setMapLoaded(false))

    return () => map.current.remove()
  }, [])

  const mapRef = map.current

  return (
    <div>
      <div id="map" style={{ width: '100%', height: '400px' }} />
      {mapRef && mapLoaded && <ChildComponent map={mapRef} />}
    </div>
  )
}
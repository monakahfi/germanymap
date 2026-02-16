import { MapContainer, Marker, TileLayer } from "react-leaflet"

import FlyToStation from "./FlyToStation"

import type { Station } from "../types/staition"

export interface MapViewProps {
  stations: Station[]
  selectedStation: Station | null
  setSelectedStation: React.Dispatch<React.SetStateAction<Station | null>>
}

const MapView = ({ stations, selectedStation, setSelectedStation }: MapViewProps) => {
  return (
    <div className=" w-full h-full border">
      <MapContainer
        center={[51.1657, 10.4515]} 
        zoom={6}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />

        {stations.map(station => (
          <Marker
            key={station.id}
            position={[station.lat, station.lng]}
            eventHandlers={{
              click: () => setSelectedStation(station), // وقتی روی Marker کلیک شد
            }}
          />
        ))}

        <FlyToStation station={selectedStation} /> {/* Zoom روی selectedStation */}
      </MapContainer>
    </div>
  )
}

export default MapView

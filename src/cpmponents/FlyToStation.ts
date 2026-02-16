import { useEffect } from "react"
import { useMap } from "react-leaflet"
import type { Station } from "../types/staition"


interface FlyToStationProps {
  station: Station | null
}

const FlyToStation = ({ station }: FlyToStationProps) => {
  const map = useMap()

  useEffect(() => {
    if (station) {
      map.flyTo([station.lat, station.lng], 13) 
    }
  }, [station, map])

  return null
}

export default FlyToStation


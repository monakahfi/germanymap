import { useState } from "react"
import type { MapViewProps } from "./MapView"

function CityFilter({ stations, setSelectedStation }: MapViewProps) {
  const [city, setCity] = useState("")

  const handleSearch = () => {
    const foundStation = stations.find(
      station => station.city.toLowerCase() === city.toLowerCase()
    )

    if (foundStation) {
      setSelectedStation(foundStation)
    } else {
      alert("No station found in this city")
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        className="w-10 h-10 bg-gray-800 text-white"
        onClick={handleSearch}
      >
        🔍
      </button>

      <input
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="h-10 border px-2"
      />
    </div>
  )
}

export default CityFilter

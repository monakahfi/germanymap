import { useState } from "react"
import { useStations } from "./hooks/usestation"
import type { Station } from "./types/staition"
import MapView from "./cpmponents/MapView"
import StationList from "./cpmponents/StationList"
import CityFilter from "./cpmponents/CityFilter"


function App() {
  const { stations, loading, error } = useStations()
  const [selectedStation, setSelectedStation] = useState<Station | null>(null)

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div className="flex flex-col w-full h-screen gap-4">
     <div className="flex  w-full h-100 justify-between items-center bg-linear-to-t from-yellow-500 via-red-600 to-black  ">
        <img src="./map.svg" alt="Map Icon" className="w-100 h-100  transform-3d ease-linear  max-sm:w-30 max-sm:h-30t " />
        <img src="./train.svg" alt="Map Icon" className="w-fit h-100 text-right transform-3d ease-linear max-md:hidden "  />
      </div>
    <div className=" w-fit h-full gap-4">
      <div className=" m-auto p-4">
          <CityFilter stations={stations}
      selectedStation={selectedStation}
      setSelectedStation={setSelectedStation}/>
    </div>
      
    </div>
    <div className="flex flex-row h-full w-full p-4">
       <div className=" m-auto p-4">
    <StationList stations={stations}  setSelectedStation={setSelectedStation}/>
    </div>
     
        <MapView
      stations={stations}
      selectedStation={selectedStation}
      setSelectedStation={setSelectedStation}
    />
     
    </div>
   
    </div>
  )
}

export default App

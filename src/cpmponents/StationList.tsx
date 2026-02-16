import type { Station } from "../types/staition"


interface StationListProps {
  stations: Station[]
  setSelectedStation: React.Dispatch<React.SetStateAction<Station | null>>
}

function StationList({ stations, setSelectedStation }: StationListProps) {
  return (
    <div>
      <h2>Station List</h2>
      <ul>
        {stations.map((station) => (
          <li key={station.id}>
            <button onClick={() => setSelectedStation(station)}>
              {station.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default StationList

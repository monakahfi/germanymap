import { useState, useEffect } from "react"
import type { Station } from "../types/staition"


export const useStations = () => {
  const [stations, setStations] = useState<Station[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          "https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw"
        )
        const data: Station[] = await response.json()
        setStations(data)
      } catch (err) {
        setError("Failed to fetch stations")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return { stations, loading, error }
}

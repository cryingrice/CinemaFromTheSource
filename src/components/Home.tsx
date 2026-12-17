import { useState, useEffect } from "react"
import type { Movie } from "../types" // import type definitions
import { Link } from "react-router-dom"
const API_URL = "https://localhost:7243/api/movies" // API endpoint for movie
export default function Home() {
  const [movies, setMovies] = useState<Movie[] | null>(null) // useState variable to store the movie data from API
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // fetch movies from API
  useEffect(() => {
    async function loadMovies() {
        try {
            const response = await fetch(API_URL)
            if (!response.ok) throw new Error(`Request failed: ${response.status}`)
            setMovies(await response.json() as Movie[])
        } 
        catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error")
        } 
        finally {
            setLoading(false)
        }
    }
    loadMovies()
  }, [])

  // note: the "div" in the loop below should be its own component and pass the movie data as props

  
    return (
    <main className="container py-4">
      <h2>Movie Reviews</h2>
      {loading && <p>Loading movies...</p>}
      {error && <p>Failed to load movies: {error}</p>}

      {!loading && !error && (
        <ul>
          {movies.map((movie) => {
            const date = movie.ReleaseDate ?? movie.releaseDate //TODO change to single
            const rating =
              movie.averageCriticRating == null
                ? "N/A"
                : `${movie.averageCriticRating.toFixed(1)} / 5`

            return (
              <li key={movie.id}>
                <Link to={`/movies/${movie.id}`}>
                  {movie.title}
                  {date != null && ` — ${date}`}
                  {" — "}{rating}
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </main>
  )
}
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

    const allMovies = movies ?? []

    const bestRatedMovies = [...allMovies]
        .filter((movie) => movie.averageCriticRating != null)
        .sort((a, b) => b.averageCriticRating! - a.averageCriticRating!)

    const newestMovies = [...allMovies]
        .filter((movie) => Number.isFinite(Date.parse(String(movie.releaseDate))))
        .sort(
            (a, b) =>
                Date.parse(String(b.releaseDate)) - Date.parse(String(a.releaseDate)),
        )

    const renderMovieRow = (items: Movie[]) => (
        <ul className="movie-row">
            {items.map((movie) => (
                <li className="movie-card" key={movie.id}>
                    <Link to={`/movies/${movie.id}`}>
                        {movie.posterUrl && (
                            <img
                                className="movie-card__poster"
                                src={movie.posterUrl}
                                alt={`Poster for ${movie.title}`}
                            />
                        )}
                        <div className="movie-card__info">
                            <h3>{movie.title}</h3>
                            <span>
                                {movie.averageCriticRating == null
                                    ? "Not rated"
                                    : `Critic average: ${movie.averageCriticRating.toFixed(1)} / 5`}
                            </span>
                        </div>
                    </Link>
                </li>
            ))}
        </ul>
    )
  
    return (
    <main className="page home-page">
      {loading && <p>Loading movies...</p>}
      {error && <p>Failed to load movies: {error}</p>}

            {!loading && !error && (
                <>
                    <section>
                        <h2>Movies by Rating</h2>
                        {bestRatedMovies.length ? renderMovieRow(bestRatedMovies) : <p>No rated movies yet.</p>}
                    </section>

                    <section>
                        <h2>Movies by Release Date</h2>
                        {newestMovies.length ? renderMovieRow(newestMovies) : <p>No release dates available.</p>}
                    </section>
                </>
            )}
    </main>
  )
}
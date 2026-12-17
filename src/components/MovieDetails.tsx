import {useEffect, useState} from "react"
import type { MovieDetailsResponse } from "../types" 
import { Link, useParams } from "react-router-dom"

const API_URL = "https://localhost:7243/api/movies" // API endpoint for movie

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>() // get the movie ID from the URL
  const [movie, setMovie] = useState<MovieDetailsResponse | null>(null) // useState variable to store the movie data from API
  const [loading, setLoading] = useState(true) // useState variable to track loading state
 const [error, setError] = useState("") // useState variable to track error state]

 useEffect(() => {
     async function loadMovie() {
         if (!id) {
                          setError("No movie ID provided")
                          setLoading(false)
                          return
         }
         try {
             setLoading(true)
             setError("")
             const response = await fetch(
                 `${API_URL}/${encodeURIComponent(id)}`)

             if (!response.ok) throw new Error(`Request failed: ${response.status}`)
             setMovie(await response.json() as MovieDetailsResponse)
         } 
         catch (err) {
             setError(err instanceof Error ? err.message : "Unknown error")
         } 
         finally {
             setLoading(false)
         }
     }

        loadMovie()
        }, [id])

        if (loading ) return <main className="container py-4"><p>Loading...</p></main>
        if (error || !movie) {
            return (
                <main className="container py-4">
                <p>Movie not found</p>
                {error && <p>Error: {error}</p>}
                <Link to="/">Back to Home</Link>
                </main>
            )
        }

    return (
        <main className="container py-4">
            <h2>{movie.title}</h2>
             {movie.synopsis && <p>{movie.synopsis}</p>}
             <p>
                Average critic rating:{" "}
                {movie.averageCriticRating == null
                    ? "N/A"
                    : `${movie.averageCriticRating.toFixed(1)} / 5`}
                {" · "}{movie.criticReviewCount} review(s)
            </p>

            {movie.reviews.length === 0 ? (
        <p>No published critic reviews yet.</p>
      ) : (
        <ul>
          {movie.reviews.map((review) => (
            <li key={review.id}>
              <strong>{review.rating}/5</strong> — {review.comment}
              <br />
              <small>
                by {review.creatorName} on{" "}
                {new Date(review.createdAtUtc).toLocaleDateString()}
              </small>
            </li>
          ))}
        </ul>
      )}

      <Link to="/">Back to Home</Link>
        </main>
    )
}